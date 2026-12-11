"use client";

import { Component, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { MERGED, PROJECTS, TOTAL, colorOf, linkTo, positionOf } from "@/data/merged";
import { STOPS, stopAt } from "@/lib/ropeStory";
import ResumeLink from "@/components/ResumeLink";

const RopeScene = dynamic(() => import("./RopeScene"), { ssr: false });

const WORDS: Record<string, { title: string; text: string }> = {
  first: { title: "One thread", text: "My first merged pull request was a setup guide for Apache Sedona, so the next person could start faster." },
  debugger: { title: "Find it by name", text: "You can now attach the VS Code C++ debugger to a running program by its name." },
  hang: { title: "The silent hang", text: "Airflow's DAG processor could wait forever on a locked database and say nothing. Now it times out." },
  twice: { title: "Never twice", text: "When an Apache Iggy consumer lost its place to another one, both could read the same messages. Now the old one lets go." },
};

class SceneBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function canDraw() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

function useMedia(query: string) {
  return useSyncExternalStore(
    useCallback((change) => {
      const media = matchMedia(query);
      media.addEventListener("change", change);
      return () => media.removeEventListener("change", change);
    }, [query]),
    () => matchMedia(query).matches,
    () => false,
  );
}

let drawable: boolean | null = null;

export default function RopeStory({ still }: { still: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [stop, setStop] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const supported = useSyncExternalStore(() => () => {}, () => (drawable ??= canDraw()), () => false);
  const coarse = useMedia("(pointer: coarse)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const update = () => {
      const room = element.offsetHeight - innerHeight;
      progress.current = room > 0 ? Math.min(1, Math.max(0, -element.getBoundingClientRect().top / room)) : 0;
      const next = stopAt(progress.current);
      setStop((current) => {
        if (current !== next) setPicked(null);
        return next;
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    const watcher = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    watcher.observe(element);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
      watcher.disconnect();
    };
  }, []);

  const id = STOPS[stop].id;
  const shown = picked !== null ? MERGED[picked] : STOPS[stop].pull !== null ? MERGED[positionOf(STOPS[stop].pull)] : null;
  const live = supported && !failed;

  return (
    <section ref={section} id="home" className={`story ${live ? "is-live" : ""} ${live && ready ? "is-ready" : ""}`} aria-label="Introduction">
      <div className="story-stage">
        <div className="story-still" aria-hidden="true">{still}</div>
        {live && (
          <div className="story-scene">
            <SceneBoundary onFail={() => setFailed(true)}>
              <RopeScene
                progress={progress}
                picked={picked}
                onPick={setPicked}
                onOpen={(thread) => open(linkTo(MERGED[thread]), "_blank", "noopener,noreferrer")}
                onReady={() => setReady(true)}
                coarse={coarse}
                still={reduced}
                active={active}
              />
            </SceneBoundary>
          </div>
        )}

        <div className="story-words">
          <div className={`story-text story-hello ${id === "start" ? "is-on" : ""}`} inert={id !== "start"}>
            <h1>Subham Sangwan</h1>
            <p>
              I fix open-source software and build things for the web. Every thread in this rope is one of my pull
              requests, merged into an Apache or Microsoft project.
            </p>
            <div className="actions">
              <a className="button" href="#projects">See my projects</a>
              <ResumeLink />
            </div>
          </div>
          {Object.entries(WORDS).map(([key, words]) => (
            <div key={key} className={`story-text ${id === key ? "is-on" : ""}`} inert={id !== key}>
              <h2>{words.title}</h2>
              <p>{words.text}</p>
            </div>
          ))}
          <div className={`story-text ${id === "now" ? "is-on" : ""}`} inert={id !== "now"}>
            <h2>{TOTAL} merged pull requests</h2>
            <ul className="story-key">
              {PROJECTS.map((project) => (
                <li key={project.repo} style={{ "--thread": project.color } as React.CSSProperties}>{project.name}</li>
              ))}
            </ul>
          </div>
        </div>

        {shown && (
          <a
            className="story-card"
            href={linkTo(shown)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ "--thread": colorOf(shown.repo) } as React.CSSProperties}
          >
            <span>{shown.repo} #{shown.number}</span>
            <strong>{shown.title}</strong>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
