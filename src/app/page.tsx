"use client";

import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  GitPullRequest,
  Menu,
  X,
  Send,
  ArrowDown,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import dynamic from "next/dynamic";
import ResumeLink from "@/components/ResumeLink";
import RevealLine from "@/components/RevealLine";
import ProjectShowcase from "@/components/ProjectShowcase";
import SkillGroups from "@/components/SkillGroups";
import PlatformRows from "@/components/PlatformRows";
import CountUp from "@/components/CountUp";
import LocalTime from "@/components/LocalTime";

const HeroOrb = dynamic(() => import("@/components/HeroOrb"), {
  ssr: false,
  loading: () => <div className="orb-fallback absolute inset-[12%] rounded-full" />,
});

const GITHUB_USERNAME = "Subham-KRLX";
const LINKEDIN_URL = "https://www.linkedin.com/in/subham-sangwan-592a0a316/";
const CONTACT_EMAIL = "subhamsangwan26@gmail.com";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "CP", href: "#cp" },
  { name: "Open Source", href: "#opensource" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const skills = [
  "Python", "JavaScript", "TypeScript", "React", "Next.js", "FastAPI",
  "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Docker", "Streamlit", "Git", "Apache Airflow"
];

const cpPlatforms = [
  { name: "Codeforces", url: "https://codeforces.com/profile/KRLX", handle: "KRLX" },
  { name: "CodeChef", url: "https://www.codechef.com/users/krlx", handle: "krlx" },
  { name: "LeetCode", url: "https://leetcode.com/u/KRLX2005/", handle: "KRLX2005" },
  { name: "GitHub", url: "https://github.com/Subham-KRLX", handle: "Subham-KRLX" },
];

const heroButtons = [
  { name: "Projects", url: "#projects" },
  { name: "Merged PRs", url: "#opensource" },
  { name: "Contact", url: "#contact" },
];

const openSourceProjects = [
  { name: "Apache Airflow", repo: "apache/airflow/pull/68118", number: 68118, description: "Added database lock timeouts and regression tests to address DAG processor hangs caused by lock contention.", language: "Python" },
  { name: "Microsoft VS Code C/C++", repo: "microsoft/vscode-cpptools/pull/14108", number: 14108, description: "Added executable-name-based process attachment for selecting debugging targets.", language: "TypeScript" },
  { name: "Microsoft MIEngine", repo: "microsoft/MIEngine/pull/1529", number: 1529, description: "Fixed long debugger argument truncation by increasing the pipe write buffer to 64 KB.", language: "C#" },
];

const projects = [
  {
    name: "Evolving-Pointer",
    category: "Web",
    description: "Advanced data structure and pointer visualization tool",
    tags: ["DSA", "Visualization"],
    url: `https://${GITHUB_USERNAME.toLowerCase()}.github.io/Evolving-Pointer/`,
    github: `https://github.com/${GITHUB_USERNAME}/Evolving-Pointer`,
    image: "/projects/evolving-pointer.jpg"
  },
  {
    name: "Property Valuation Advisor",
    category: "AI / ML",
    description: "Estimates housing prices from 10 property features using Random Forest regression, with comparable-property matching and downloadable PDF reports.",
    tags: ["Python", "Streamlit", "Random Forest"],
    url: "https://subham-property-advisor.streamlit.app/",
    github: `https://github.com/${GITHUB_USERNAME}/property-valuation-agentic-advisor`,
    image: "/projects/property-valuation-architecture.png",
    imageFit: "contain",
  },
  {
    name: "Porsche Premium Car Experience",
    caseStudy: "/projects/porsche-911-studio",
    category: "Web",
    description: "Next.js vehicle showcase with a 911 configurator for paint, wheels and trim, a configuration summary, and My Garage builds saved on the same device.",
    tags: ["Next.js", "TypeScript", "GSAP"],
    url: "https://porsche-premium-car-experience-three.vercel.app/",
    github: `https://github.com/${GITHUB_USERNAME}/Porsche-premium-car-experience`,
    image: "/projects/porsche-premium-car-experience.jpg"
  },
  {
    name: "Wine Quality Predictor",
    caseStudy: "/projects/wine-quality-predictor",
    category: "AI / ML",
    description: "Predicts wine quality from 11 physicochemical features using Random Forest, with a FastAPI prediction service and React interface.",
    tags: ["Python", "FastAPI", "React", "Docker"],
    url: "https://wine-quality-predictor-pi.vercel.app/",
    github: `https://github.com/${GITHUB_USERNAME}/Wine-quality-predictor-`,
    image: "/projects/wine-quality-predictor.jpg"
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState(0);
  const [projectFilter, setProjectFilter] = useState("All");
  const [contactFeedback, setContactFeedback] = useState("");
  const [copyPending, setCopyPending] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const visibleProjects = projects.filter(project => projectFilter === "All" || project.category === projectFilter);
  const reduceMotion = useReducedMotion();
  const pinned = !reduceMotion && visibleProjects.length > 1;
  const roles = ["Full-Stack Developer", "Open Source Contributor", "Product Manager Intern"];
  const containerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]");
    links?.[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
      }
      if (event.key === "Tab" && links?.length) {
        const controls = [menuButtonRef.current, ...Array.from(links)].filter(
          (element): element is HTMLButtonElement | HTMLAnchorElement => element !== null
        );
        const index = controls.indexOf(document.activeElement as HTMLAnchorElement);
        const next = event.shiftKey
          ? (index - 1 + controls.length) % controls.length
          : (index + 1) % controls.length;
        event.preventDefault();
        controls[next].focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (media.matches) setMobileMenuOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      media.removeEventListener("change", closeOnDesktop);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    // Only one orb canvas runs at a time: the large one beside the text, or the compact one behind it.
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length, reduceMotion]);

  const handleCopyEmail = async () => {
    setCopyPending(true);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setContactFeedback("Email address copied.");
    } catch {
      setContactFeedback("Copy unavailable. You can select the email address above and copy it manually.");
    } finally {
      setCopyPending(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    for (const field of event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")) {
      field.setCustomValidity(field.value.trim() ? "" : "Please enter more than spaces.");
      if (!field.reportValidity()) return;
    }
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      [`Hi Subham,`, "", message, "", `From: ${name}`, `Email: ${email}`].join("\n")
    );

    setContactFeedback("Email app requested. Your message has not been sent by this website.");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <MotionConfig reducedMotion="user">
    <div ref={containerRef} className="min-h-screen bg-[#faf8f5] text-[#1a1a1a] overflow-x-clip">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="fixed inset-0 noise pointer-events-none z-50" />

      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-[#1a1a1a]/85 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06)]" : "mix-blend-difference"
        }`}
      >
        <div className={`max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between transition-[padding] duration-300 ${scrolled ? "py-4" : "py-6"}`}>
          <motion.a
            href="#home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold text-white"
          >
            SS.
          </motion.a>

          <div className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="text-sm font-medium text-white hover:opacity-60 transition-opacity"
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="lg:hidden text-white"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          id="mobile-navigation"
          ref={menuRef}
          role="navigation"
          aria-label="Mobile navigation"
          className="fixed inset-0 bg-[#1a1a1a] z-30 flex flex-col items-center justify-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-bold text-white hover:text-[#ff5c00] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}

      <main id="main-content" tabIndex={-1}>
      <section id="home" className="min-h-screen relative flex flex-col justify-between pt-32 pb-12">
        <div className="absolute top-20 right-12 w-[500px] h-[500px] bg-[#ff5c00] opacity-20 blur-[150px] rounded-full" />
        <div className="absolute bottom-20 left-12 w-[400px] h-[400px] bg-[#1a1a1a] opacity-10 blur-[120px] rounded-full" />
        {isDesktop === false && (
          <div className="lg:hidden pointer-events-none absolute -right-[18%] top-16 w-[78vw] max-w-[420px] aspect-square opacity-75">
            <HeroOrb animate={!reduceMotion} compact />
          </div>
        )}

        <div className="relative z-10 flex-1 flex items-center px-6 md:px-12">
          <div className="max-w-[1800px] min-w-0 mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="min-w-0 max-w-full"
            >
              <p className="text-sm font-mono text-[#6b6b6b] mb-4 tracking-widest uppercase">
                Open to software and AI/ML internships
              </p>
              <h1 className="text-2xl min-[375px]:text-[2rem] sm:text-6xl md:text-7xl lg:text-[3rem] xl:text-[3.75rem] 2xl:text-[4.5rem] font-extrabold leading-[1.05] tracking-normal">
                SUBHAM
                <br />
                <span className="text-stroke">SANGWAN</span>
              </h1>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px bg-[#1a1a1a] w-16" />
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-xl font-medium text-[#ff5c00]"
                >
                  {roles[currentRole]}
                </motion.span>
              </div>

              <div className="mt-12 grid grid-cols-2 sm:flex sm:flex-wrap gap-3 max-w-full">
                {heroButtons.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    className="px-3 sm:px-5 py-2.5 border-2 border-[#1a1a1a] text-center text-sm font-bold uppercase tracking-normal hover:bg-[#1a1a1a] hover:text-white transition-all"
                  >
                    {platform.name}
                  </a>
                ))}
                <ResumeLink />
              </div>

              <div className="mt-8 flex items-center gap-2 text-[#6b6b6b]">
                <MapPin size={16} />
                <span className="text-sm">Pilani, Rajasthan | Pune, Maharashtra</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-square max-w-[560px] ml-auto relative">
                {isDesktop && <HeroOrb animate={!reduceMotion} />}
                <span className="pointer-events-none absolute bottom-6 left-0 font-mono text-xs tracking-[0.3em] text-[#6b6b6b]">
                  MOVE YOUR CURSOR
                </span>
                <a
                  href="#projects"
                  aria-label="Jump to projects"
                  className="absolute top-2 right-2 w-24 h-24 bg-[#1a1a1a] rounded-full flex items-center justify-center animate-float hover:bg-[#ff5c00] transition-colors"
                >
                  <ArrowUpRight className="text-white" size={32} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div style={{ y: reduceMotion ? 0 : y }} className="px-6 md:px-12">
          <a href="#about" className="inline-flex items-center gap-4 group">
            <span className="text-sm font-mono tracking-wider">SCROLL TO EXPLORE</span>
            <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </section>

      <section className="py-8 border-y border-[#e5e0d8] overflow-hidden">
        <div className="flex animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} aria-hidden={i === 1 ? true : undefined} className="flex shrink-0">
              {skills.map((skill) => (
                <span key={`${i}-${skill}`} className="px-8 text-4xl md:text-6xl font-bold text-[#1a1a1a]/10 whitespace-nowrap">
                  {skill} <span className="text-[#ff5c00]">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="py-32 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-16 items-start"
          >
            <div>
              <span className="text-sm font-mono text-[#ff5c00] tracking-widest">01 — ABOUT</span>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-4 leading-tight">
                <RevealLine>BUILDING</RevealLine>
                <RevealLine delay={0.08}><span className="text-stroke">DIGITAL</span></RevealLine>
                <RevealLine delay={0.16}>EXPERIENCES</RevealLine>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-[#1a1a1a] text-white text-sm font-bold">
                AI & ML undergraduate @ Newton School of Technology, Pune
              </div>

              <p className="text-xl leading-relaxed text-[#4a4a4a]">
                I build full-stack applications and deploy machine learning projects using
                Python, FastAPI and React. My merged contributions to Apache Airflow and
                Microsoft developer tools cover debugging features, reliability fixes and regression tests.
              </p>

              <div className="border-t border-[#e5e0d8] pt-6">
                <h3 className="text-lg font-bold">Product Manager Intern · Tribore AI</h3>
                <p className="mt-1 text-sm text-[#6b6b6b]">May 2026 - Present · Remote</p>
                <p className="mt-3 leading-relaxed text-[#4a4a4a]">
                  Defined workflow requirements for credit risk assessment, underwriting and
                  monitoring automation, translating product flows into API and interface requirements.
                </p>
              </div>

              <div className="grid gap-4 pt-6 border-t border-[#e5e0d8]">
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center justify-between group py-3 border-b border-[#e5e0d8]">
                  <span className="flex items-center gap-3">
                    <Mail size={18} />
                    subhamsangwan26@gmail.com
                  </span>
                  <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a href="tel:+918233373001" className="flex items-center justify-between group py-3 border-b border-[#e5e0d8]">
                  <span className="flex items-center gap-3">
                    <Phone size={18} />
                    +91 82333 73001
                  </span>
                  <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between group py-3 border-b border-[#e5e0d8] w-full text-left"
                >
                  <span className="flex items-center gap-3">
                    <Github size={18} />
                    View My GitHub
                  </span>
                  <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="py-32 px-6 md:px-12 bg-[#1a1a1a] text-white">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-mono text-[#ff5c00] tracking-widest">02 — SKILLS</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-4 mb-16">
              <RevealLine>TECH <span className="text-stroke" style={{ WebkitTextStroke: "2px white" }}>STACK</span></RevealLine>
            </h2>

            <SkillGroups />
          </motion.div>
        </div>
      </section>

      <section id="cp" className="py-32 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-mono text-[#ff5c00] tracking-widest">03 — COMPETITIVE PROGRAMMING</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-4 mb-8">
              <RevealLine><CountUp to={1000} suffix="+" /> <span className="text-stroke">PROBLEMS</span></RevealLine>
            </h2>
            <p className="text-xl text-[#6b6b6b] mb-16 max-w-2xl">
              Love challenging contests and problem-solving across multiple platforms.
            </p>

            <PlatformRows platforms={cpPlatforms} />
          </motion.div>
        </div>
      </section>

      <section id="opensource" className="py-32 px-6 md:px-12 bg-[#f0ebe3]">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-mono text-[#ff5c00] tracking-widest">04 — OPEN SOURCE</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mt-4 mb-16 break-words">
              <RevealLine>MERGED PRS</RevealLine>
            </h2>

            <div className="space-y-4">
              {openSourceProjects.map((project, index) => (
                <motion.a
                  key={project.name}
                  href={`https://github.com/${project.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b-2 border-[#1a1a1a] py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer hover:pl-4 transition-all w-full text-left"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold flex items-center gap-3">
                      <GitPullRequest size={18} className="text-[#ff5c00] shrink-0" />
                      {project.name}
                    </h3>
                    <p className="text-[#6b6b6b] mt-1">{project.description}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-sm font-medium">Merged #{project.number}</span>
                    <span className="px-3 py-1 bg-[#1a1a1a] text-white text-xs font-bold">
                      {project.language}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-3 mt-12 px-8 py-4 bg-[#1a1a1a] text-white font-bold uppercase tracking-wider"
            >
              See More on GitHub
              <ExternalLink size={18} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-32 px-6 md:px-12">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-mono text-[#ff5c00] tracking-widest">05 — PROJECTS</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-4 mb-8">
              <RevealLine>SELECTED <span className="text-stroke">WORK</span></RevealLine>
            </h2>

            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 mb-8">
              {["All", "AI / ML", "Web"].map(filter => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={projectFilter === filter}
                  aria-controls="project-grid"
                  onClick={() => setProjectFilter(filter)}
                  className={`min-h-11 px-5 py-2 border-2 border-[#1a1a1a] text-sm font-bold transition-colors ${projectFilter === filter ? "bg-[#1a1a1a] text-white" : "hover:bg-[#e5e0d8]"}`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <p role="status" className="text-sm text-[#6b6b6b] mb-6">
              {visibleProjects.length} projects{projectFilter === "All" ? "" : ` in ${projectFilter}`}
            </p>
            <div id="project-grid" className={`grid md:grid-cols-2 gap-8 ${pinned ? "lg:hidden" : ""}`}>
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className="aspect-[4/3] bg-[#1a1a1a] relative overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className={`${project.imageFit === "contain" ? "object-contain p-5 sm:p-8 bg-[#f5f0e3]" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[120px] font-extrabold text-white/5">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-xl sm:text-2xl font-bold text-white break-words">{project.name}</h3>
                    </div>
                    {project.url !== project.github && <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={project.url === project.github ? `View ${project.name} repository` : `Open ${project.name} live demo`}
                      title={project.url === project.github ? "View repository" : "Open live demo"}
                      className="absolute top-6 right-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-full"
                    >
                      <div className="w-12 h-12 bg-[#ff5c00] rounded-full flex items-center justify-center">
                        <ArrowUpRight className="text-white" size={24} />
                      </div>
                    </a>}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} source code on GitHub`}
                      title="View source code"
                      className="absolute top-6 left-6 w-12 h-12 bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <Github className="text-white" size={20} />
                    </a>
                  </div>
                  <div className="mt-4">
                    <p className="text-[#6b6b6b]">{project.description}</p>
                    {project.caseStudy && (
                      <Link href={project.caseStudy} aria-label={`Read ${project.name} case study`} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4">
                        View case study <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 border border-[#e5e0d8] text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        {pinned && (
          <div className="hidden lg:block w-screen ml-[calc(50%-50vw)]">
            <ProjectShowcase projects={visibleProjects} />
          </div>
        )}
      </section>

      <section id="contact" className="py-32 px-6 md:px-12 bg-[#1a1a1a] text-white">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <span className="text-sm font-mono text-[#ff5c00] tracking-widest">06 — CONTACT</span>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs tracking-widest uppercase text-white/70">
                  <span className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full rounded-full bg-[#3ddc84] opacity-75 motion-safe:animate-ping" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#3ddc84]" />
                    </span>
                    Available for internships
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={14} aria-hidden="true" /> Pune, India <LocalTime />
                  </span>
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-4 leading-tight">
                  <RevealLine>LET&apos;S WORK</RevealLine>
                  <RevealLine delay={0.08}><span className="text-stroke" style={{ WebkitTextStroke: "2px white" }}>TOGETHER</span></RevealLine>
                </h2>
                <p className="text-xl text-white/60 mt-8 max-w-md">
                  Hiring for a software or AI/ML internship, or have a project in mind? Send me a message.
                </p>
                <div className="mt-10 flex items-center gap-3 max-w-full">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group relative min-w-0 break-words text-lg sm:text-2xl xl:text-3xl font-bold text-white hover:text-[#ff5c00] transition-colors"
                  >
                    {CONTACT_EMAIL.split("@")[0]}
                    <wbr />@{CONTACT_EMAIL.split("@")[1]}
                    <span aria-hidden="true" className="absolute left-0 -bottom-1 h-0.5 w-full origin-left scale-x-0 bg-[#ff5c00] transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    disabled={copyPending}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="h-11 w-11 shrink-0 border border-white/40 flex items-center justify-center hover:bg-white hover:text-[#1a1a1a] disabled:opacity-50 transition-colors"
                  >
                    <Copy size={18} aria-hidden="true" />
                  </button>
                </div>
                <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 min-h-12 max-w-md text-sm text-white/80">
                  {contactFeedback}
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: "LinkedIn", url: LINKEDIN_URL, icon: Linkedin },
                    { name: "GitHub", url: `https://github.com/${GITHUB_USERNAME}`, icon: Github },
                  ].map(({ name, url, icon: Icon }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${name} (opens in a new tab)`}
                      className="group inline-flex min-h-12 items-center gap-3 border border-white/25 px-5 text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-[#1a1a1a] transition-colors"
                    >
                      <Icon size={18} aria-hidden="true" />
                      {name}
                      <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
                    </a>
                  ))}
                </div>
              </div>

              <form className="space-y-6" onSubmit={handleContactSubmit} onInput={event => {
                const field = event.target;
                if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
              }}>
                <p className="text-sm text-white/70">Opens your email app with a draft. Send the email there to contact me.</p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="text-sm font-mono text-white/80 mb-2 block">YOUR NAME</label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      maxLength={120}
                      required
                      placeholder="John Doe"
                      className="bg-transparent border-white/20 border-2 h-14 text-white placeholder:text-white/30 focus:border-[#ff5c00]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-sm font-mono text-white/80 mb-2 block">YOUR EMAIL</label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      placeholder="john@example.com"
                      className="bg-transparent border-white/20 border-2 h-14 text-white placeholder:text-white/30 focus:border-[#ff5c00]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-sm font-mono text-white/80 mb-2 block">YOUR MESSAGE</label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    maxLength={4000}
                    required
                    placeholder="Tell me about your project..."
                    rows={6}
                    className="min-h-40 bg-transparent border-white/20 border-2 text-white placeholder:text-white/30 focus:border-[#ff5c00] resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-14 bg-[#ff5c00] hover:bg-[#e55200] text-white font-bold uppercase tracking-wider"
                >
                  <Send size={18} className="mr-2" />
                  Create Email Draft
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      </main>
      <footer className="py-12 px-6 md:px-12 border-t border-[#e5e0d8]">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[#6b6b6b]">
            © {new Date().getFullYear()} Subham Sangwan — Open Source
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: Github, url: `https://github.com/${GITHUB_USERNAME}`, label: "GitHub" },
              { icon: Linkedin, url: LINKEDIN_URL, label: "LinkedIn" },
              { icon: Mail, url: `mailto:${CONTACT_EMAIL}`, label: "Email" },
            ].map(({ icon: Icon, url, label }) => (
              <a
                key={url}
                href={url}
                aria-label={label}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={url.startsWith("http") ? "noreferrer" : undefined}
                className="w-12 h-12 border-2 border-[#1a1a1a] flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
