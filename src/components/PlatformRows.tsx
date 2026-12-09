"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type Platform = { name: string; url: string; handle: string };

/** Coding profiles as full-width rows that fill with orange from the left on hover. */
export default function PlatformRows({ platforms }: { platforms: Platform[] }) {
  return (
    <ul className="border-t-2 border-[#1a1a1a]">
      {platforms.map((platform, index) => (
        <motion.li
          key={platform.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.6, delay: index * 0.08 }}
          className="border-b-2 border-[#1a1a1a]"
        >
          <a
            href={platform.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${platform.name} profile, ${platform.handle} (opens in a new tab)`}
            className="group relative flex items-center gap-4 sm:gap-8 overflow-hidden px-2 sm:px-4 py-6 md:py-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#ff5c00] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
            <span className="relative font-mono text-xs sm:text-sm text-[#ff5c00] group-hover:text-white transition-colors">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="relative flex-1 text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight group-hover:text-white transition-colors">
              {platform.name}
            </span>
            <span className="relative hidden sm:block font-mono text-sm text-[#6b6b6b] group-hover:text-white/85 transition-colors">
              @{platform.handle}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="relative shrink-0 size-7 md:size-10 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-white"
            />
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
