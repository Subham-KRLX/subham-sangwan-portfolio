"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

export type ShowcaseProject = {
  name: string;
  category: string;
  description: string;
  tags: string[];
  url: string;
  github: string;
  image?: string;
  imageFit?: string;
  caseStudy?: string;
};

/** Desktop only: the section pins while the projects slide past, one screen each. */
export default function ProjectShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const last = Math.max(projects.length - 1, 0);
  const x = useTransform(smooth, [0, 1], ["0vw", `-${last * 72}vw`]);
  const progress = useTransform(smooth, [0, 1], ["0%", "100%"]);

  if (reduceMotion || projects.length < 2) return null;

  return (
    <div ref={sectionRef} className="relative" style={{ height: `${100 + last * 75}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-[6vw] pl-[max(3rem,calc((100vw-1800px)/2+3rem))] pr-[22vw] will-change-transform">
          {projects.map((project, index) => (
            <article key={project.name} className="group w-[66vw] max-w-[1100px] shrink-0">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#1a1a1a]">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="66vw"
                    className={`${
                      project.imageFit === "contain" ? "object-contain p-10 bg-[#f5f0e3]" : "object-cover"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute top-6 left-8 px-3 py-1.5 bg-black/70 backdrop-blur-sm font-mono text-xs tracking-widest text-white">
                  {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between gap-6">
                  <div>
                    <span className="font-mono text-xs tracking-[0.3em] text-[#ff8a4c] uppercase">{project.category}</span>
                    <h3 className="mt-2 text-4xl xl:text-6xl font-bold text-white leading-none">{project.name}</h3>
                  </div>
                  <div className="flex shrink-0 gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                      className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/90 transition-colors"
                    >
                      <Github className="text-white" size={22} />
                    </a>
                    {project.url !== project.github && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.name} live demo`}
                        className="w-14 h-14 rounded-full bg-[#ff5c00] flex items-center justify-center transition-transform group-hover:rotate-45"
                      >
                        <ArrowUpRight className="text-white" size={26} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-[1fr_auto] gap-8 items-start">
                <p className="text-lg text-[#6b6b6b] max-w-2xl">{project.description}</p>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex flex-wrap justify-end gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 border border-[#e5e0d8] text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.caseStudy && (
                    <Link href={project.caseStudy} className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
                      View case study <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="mx-12 mt-10 h-px bg-[#e5e0d8]" aria-hidden="true">
          <motion.div style={{ width: progress }} className="h-px bg-[#ff5c00]" />
        </div>
      </div>
    </div>
  );
}
