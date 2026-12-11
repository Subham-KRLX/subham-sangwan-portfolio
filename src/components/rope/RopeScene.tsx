"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  type DirectionalLight,
  MathUtils,
  type Mesh,
  MeshStandardMaterial,
  type PerspectiveCamera,
  Vector3,
} from "three";
import { MERGED, colorOf } from "@/data/merged";
import { END, THREAD, looseAt, threadPoint } from "@/lib/rope";
import { poseAt } from "@/lib/ropeStory";

const PAPER = "#e4ebe8";

/** One mesh for the whole rope, so it draws in a single call. */
function buildRope(step: number, sides: number) {
  const total = MERGED.length;
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const threads: number[] = [];
  const along: number[] = [];
  const faces: number[] = [];
  const here = new Vector3();
  const ahead = new Vector3();
  const tangent = new Vector3();
  const side = new Vector3();
  const up = new Vector3();
  const out = new Vector3();

  MERGED.forEach((pull, thread) => {
    const color = new Color(colorOf(pull.repo));
    const shade = 0.88 + ((thread * 37) % 17) / 70;
    const start = looseAt(thread, total);
    const count = Math.ceil((END - start) / step);
    const first = positions.length / 3;
    for (let i = 0; i <= count; i++) {
      const x = start + (i / count) * (END - start);
      here.set(...threadPoint(thread, total, x));
      ahead.set(...threadPoint(thread, total, x + 0.02));
      tangent.subVectors(ahead, here).normalize();
      side.set(0, 0, 1).cross(tangent).normalize();
      up.crossVectors(tangent, side);
      const thickness = THREAD * Math.min(1, 0.25 + i * step * 1.5);
      for (let k = 0; k <= sides; k++) {
        const turn = (k / sides) * Math.PI * 2;
        out.copy(side).multiplyScalar(Math.cos(turn)).addScaledVector(up, Math.sin(turn));
        positions.push(here.x + out.x * thickness, here.y + out.y * thickness, here.z + out.z * thickness);
        normals.push(out.x, out.y, out.z);
        colors.push(color.r * shade, color.g * shade, color.b * shade);
        threads.push(thread);
        along.push(x, k / sides);
        if (i < count && k < sides) {
          const a = first + i * (sides + 1) + k;
          const b = a + sides + 1;
          faces.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
    }
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(normals), 3));
  geometry.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));
  geometry.setAttribute("aThread", new BufferAttribute(new Float32Array(threads), 1));
  geometry.setAttribute("aAlong", new BufferAttribute(new Float32Array(along), 2));
  geometry.setIndex(faces);
  geometry.computeBoundingSphere();
  return geometry;
}

function buildMaterial() {
  const uniforms = { uActive: { value: -1 }, uFocus: { value: 0 }, uPaper: { value: new Color("#dfe8e4") } };
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aThread; attribute vec2 aAlong; varying float vThread; varying vec2 vAlong;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvThread = aThread; vAlong = aAlong;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uActive; uniform float uFocus; uniform vec3 uPaper; varying float vThread; varying vec2 vAlong;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        // Two plies twisted into yarn.
        float ply = abs(sin(vAlong.y * 6.2832 + vAlong.x * 11.0));
        float softness = clamp(fwidth(vAlong.x) * 9.0, 0.0, 1.0);
        diffuseColor.rgb *= mix(mix(0.74, 1.08, smoothstep(0.0, 0.75, ply)), 0.92, softness);
        float other = step(0.5, abs(vThread - uActive));
        diffuseColor.rgb = mix(diffuseColor.rgb, uPaper, uFocus * other * 0.82);`,
      );
  };
  material.userData.uniforms = uniforms;
  return material;
}

function setCursor(event: ThreeEvent<PointerEvent>, cursor: string) {
  (event.nativeEvent.target as HTMLElement).style.cursor = cursor;
}

type RopeProps = {
  progress: { current: number };
  picked: number | null;
  onPick: (thread: number | null) => void;
  onOpen: (thread: number) => void;
  onReady: () => void;
  coarse: boolean;
  still: boolean;
};

function Rope({ progress, picked, onPick, onOpen, onReady, coarse, still }: RopeProps) {
  const geometry = useMemo(() => buildRope(coarse ? 0.26 : 0.17, coarse ? 5 : 7), [coarse]);
  const material = useMemo(() => buildMaterial(), []);
  const mesh = useRef<Mesh<BufferGeometry, MeshStandardMaterial>>(null);
  const light = useRef<DirectionalLight>(null);
  const eased = useRef<number | null>(null);
  const ready = useRef(false);
  const look = useMemo(() => new Vector3(), []);

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame((state, delta) => {
    const { pointer, size } = state;
    const camera = state.camera as PerspectiveCamera;
    const uniforms = mesh.current?.material.userData.uniforms;
    if (!uniforms) return;
    const ease = still ? 1 : 1 - Math.exp(-Math.min(delta, 0.1) * 6);
    eased.current = eased.current === null ? progress.current : MathUtils.lerp(eased.current, progress.current, ease);
    const aspect = size.width / size.height;
    const pose = poseAt(eased.current, aspect);
    const lean = coarse || still ? 0 : 1;
    camera.position.set(
      pose.from[0] + pointer.x * 0.35 * lean,
      pose.from[1] + pointer.y * 0.25 * lean,
      pose.from[2],
    );
    look.set(...pose.at);
    camera.lookAt(look);
    // Moves the rope aside for the words.
    if (aspect > 1) camera.setViewOffset(size.width, size.height, -pose.aside * size.width, -pose.drop * size.height, size.width, size.height);
    else camera.setViewOffset(size.width, size.height, 0, pose.lift * size.height, size.width, size.height);

    const chosen = picked ?? pose.thread;
    if (chosen !== null) uniforms.uActive.value = chosen;
    uniforms.uFocus.value = MathUtils.lerp(uniforms.uFocus.value, chosen === null ? 0 : 1, still ? 1 : Math.min(1, delta * 7));

    if (light.current) {
      light.current.position.set(pose.at[0] - 5, 9, 9);
      light.current.target.position.set(pose.at[0], 0, 0);
      light.current.target.updateMatrixWorld();
    }
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(() => requestAnimationFrame(onReady));
    }
  });

  const threadOf = (event: ThreeEvent<PointerEvent | MouseEvent>) =>
    event.face ? Math.round(geometry.getAttribute("aThread").getX(event.face.a)) : null;

  return (
    <>
      <directionalLight
        ref={light}
        intensity={3.1}
        color="#fffdf6"
        castShadow
        shadow-mapSize={coarse ? [1024, 1024] : [2048, 2048]}
        shadow-radius={5}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
        shadow-camera-left={-22}
        shadow-camera-right={16}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-far={40}
      />
      <hemisphereLight args={["#ffffff", "#cfdcd8", 2.2]} />
      <mesh
        ref={mesh}
        geometry={geometry}
        material={material}
        castShadow
        receiveShadow
        onPointerMove={coarse ? undefined : (event) => {
          const thread = threadOf(event);
          if (thread !== picked) onPick(thread);
          setCursor(event, "pointer");
        }}
        onPointerOut={coarse ? undefined : (event) => {
          onPick(null);
          setCursor(event, "");
        }}
        onClick={(event) => {
          if (event.delta > 4) return;
          const thread = threadOf(event);
          if (thread === null) return;
          if (coarse) onPick(thread);
          else onOpen(thread);
        }}
      />
      <mesh position={[20, 0, -2.2]} receiveShadow>
        <planeGeometry args={[160, 90]} />
        <shadowMaterial opacity={0.13} color="#1f3a3a" />
      </mesh>
      <fog attach="fog" args={[PAPER, 20, 46]} />
    </>
  );
}

export default function RopeScene({ active, ...props }: RopeProps & { active: boolean }) {
  return (
    <Canvas
      shadows="percentage"
      flat
      camera={{ fov: 32, near: 0.1, far: 90, position: [42, 3, 10] }}
      dpr={props.coarse ? [1, 1.5] : [1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
      style={{ touchAction: "pan-y" }}
    >
      <Rope {...props} />
    </Canvas>
  );
}
