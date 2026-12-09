"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color, MathUtils, type Mesh, type ShaderMaterial } from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
      i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
      i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  const float RADIUS = 1.35;

  float wave(vec3 direction) {
    return snoise(direction * 0.9 + vec3(uTime * 0.18, uTime * 0.12, 0.0)) * (0.16 + uScroll * 0.22);
  }

  vec3 surface(vec3 direction) {
    return direction * RADIUS * (1.0 + wave(direction));
  }

  void main() {
    vec3 direction = normalize(position);
    vec3 helper = abs(direction.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tangent = normalize(cross(direction, helper));
    vec3 bitangent = cross(direction, tangent);
    vec3 center = surface(direction);
    // Normals from nearby surface points, so the light follows the waves.
    vec3 alongTangent = surface(normalize(direction + tangent * 0.01));
    vec3 alongBitangent = surface(normalize(direction + bitangent * 0.01));
    vec3 displacedNormal = normalize(cross(alongTangent - center, alongBitangent - center));
    if (dot(displacedNormal, direction) < 0.0) displacedNormal = -displacedNormal;

    vNoise = wave(direction) / 0.16;
    vec4 viewPosition = modelViewMatrix * vec4(center, 1.0);
    vNormal = normalize(normalMatrix * displacedNormal);
    vView = normalize(-viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uDeep;
  uniform vec3 uGlow;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 lightDirection = normalize(vec3(-0.5, 0.8, 0.7));
    float fresnel = pow(1.0 - max(dot(normal, vView), 0.0), 3.0);
    float diffuse = max(dot(normal, lightDirection), 0.0);
    float specular = pow(max(dot(reflect(-lightDirection, normal), vView), 0.0), 40.0);
    vec3 color = mix(uDeep, uBase, 0.35 + 0.65 * diffuse);
    color = mix(color, uBase * 1.15, smoothstep(-1.0, 1.0, vNoise) * 0.25);
    color += specular * 0.9;
    color = mix(color, uGlow, fresnel * 0.7);
    gl_FragColor = vec4(color, 1.0);
    // The uniforms hold linear colors, so convert back to sRGB or the orange turns red.
    #include <colorspace_fragment>
  }
`;

function Orb({ animate, compact }: { animate: boolean; compact: boolean }) {
  const mesh = useRef<Mesh>(null);
  const material = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uBase: { value: new Color("#ff5c00") },
      uDeep: { value: new Color("#e04600") },
      uGlow: { value: new Color("#ffd2b3") },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!mesh.current || !material.current) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    material.current.uniforms.uTime.value += animate ? delta : 0;
    material.current.uniforms.uScroll.value = MathUtils.lerp(
      material.current.uniforms.uScroll.value,
      scroll,
      0.08,
    );
    // Lean toward the pointer, and turn further as the hero scrolls away.
    // Touch screens have no hover, so the compact orb turns slowly by itself instead.
    const drift = compact ? state.clock.elapsedTime * 0.15 : state.pointer.x * 0.6;
    mesh.current.rotation.y = MathUtils.lerp(mesh.current.rotation.y, drift + scroll * 1.5, 0.05);
    mesh.current.rotation.x = MathUtils.lerp(mesh.current.rotation.x, compact ? 0 : -state.pointer.y * 0.4, 0.05);
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, compact ? 48 : 96]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

export default function HeroOrb({ animate, compact = false }: { animate: boolean; compact?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={compact ? [1, 1.5] : [1, 1.75]}
      gl={{ antialias: !compact, alpha: true, powerPreference: compact ? "low-power" : "high-performance" }}
      frameloop={animate ? "always" : "demand"}
      aria-hidden="true"
    >
      <Orb animate={animate} compact={compact} />
    </Canvas>
  );
}
