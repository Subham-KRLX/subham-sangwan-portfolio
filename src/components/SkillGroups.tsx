"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";
import { motion } from "framer-motion";

const groups = [
  { label: "Languages", skills: ["Python", "JavaScript", "TypeScript"] },
  { label: "Frontend", skills: ["React", "Next.js", "Streamlit"] },
  { label: "Backend & data", skills: ["FastAPI", "Node.js", "Express.js", "PostgreSQL", "MongoDB"] },
  { label: "Tools & platforms", skills: ["Docker", "Git", "Apache Airflow"] },
];

/** Skills grouped by kind, with a soft spotlight that follows the pointer across the rows. */
export default function SkillGroups() {
  const listRef = useRef<HTMLDivElement>(null);

  const moveSpotlight = (event: PointerEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list) return;
    const bounds = list.getBoundingClientRect();
    list.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    list.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <div ref={listRef} onPointerMove={moveSpotlight} className="skills-spotlight relative border-t border-white/15">
      {groups.map((group, groupIndex) => (
        <motion.div
          key={group.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, delay: groupIndex * 0.08 }}
          className="relative grid md:grid-cols-[minmax(180px,260px)_1fr] gap-4 md:gap-12 py-8 md:py-10 border-b border-white/15"
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-[#ff5c00]">{String(groupIndex + 1).padStart(2, "0")}</span>
            <h3 className="font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-white/60">{group.label}</h3>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {group.skills.map((skill) => (
              <li
                key={skill}
                className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white/85 transition-[color,transform] duration-300 hover:text-[#ff5c00] hover:-translate-y-1 cursor-default"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
