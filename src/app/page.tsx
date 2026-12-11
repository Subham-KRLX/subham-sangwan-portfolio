import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import Climb from "@/components/Climb";
import CopyEmail from "@/components/CopyEmail";
import ResumeLink from "@/components/ResumeLink";
import RopeStill from "@/components/rope/RopeStill";
import RopeStory from "@/components/rope/RopeStory";
import { MERGED, PROJECTS, TOTAL, linkTo } from "@/data/merged";
import { projects } from "@/data/projects";

const EMAIL = "subhamsangwan26@gmail.com";
const GITHUB = "https://github.com/Subham-KRLX";
const LINKEDIN = "https://www.linkedin.com/in/subham-sangwan-592a0a316/";

const month = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

const elsewhere = [
  ["GitHub", GITHUB],
  ["LinkedIn", LINKEDIN],
];

const coding = [
  { name: "Codeforces", handle: "KRLX", url: "https://codeforces.com/profile/KRLX", rating: "1123", note: "best rating" },
  { name: "LeetCode", handle: "KRLX2005", url: "https://leetcode.com/u/KRLX2005/", rating: "1679", note: "contest rating, top 16%" },
  { name: "CodeChef", handle: "krlx", url: "https://www.codechef.com/users/krlx", rating: "1436", note: "best rating" },
];

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="bar">
        <a href="#home" className="bar-name">Subham Sangwan</a>
        <nav aria-label="Main">
          <a href="#opensource">Open source</a>
          <a href="#projects">Projects</a>
          <a href="#coding">Coding</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <RopeStory still={<RopeStill />} />

        <section id="opensource" className="wrap band">
          <h2 className="title">Pull one out</h2>
          <p className="lead">{TOTAL} pull requests merged into Apache and Microsoft projects. Open a project to see them.</p>
          <div className="spools">
            {PROJECTS.map((project) => {
              const pulls = MERGED.filter((pull) => pull.repo === project.repo).reverse();
              return (
                <details key={project.repo} className="spool" style={{ "--thread": project.color } as CSSProperties}>
                  <summary>
                    <span className="spool-name">{project.name}</span>
                    <span className="spool-what">{project.what}</span>
                    <Plus className="spool-plus" size={24} aria-hidden="true" />
                  </summary>
                  <ul>
                    {pulls.map((pull) => (
                      <li key={pull.number}>
                        <a href={linkTo(pull)} target="_blank" rel="noopener noreferrer">
                          <span>{pull.title}</span>
                          <span className="spool-when">{month.format(new Date(pull.date))}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </section>

        <section id="projects" className="band">
          <div className="wrap">
            <h2 className="title">Things I built</h2>
          </div>
          <div className="work wrap">
            {projects.map((project) => (
              <article key={project.name} className="piece">
                <a className="piece-photo" href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  <Image src={project.image} alt="" width={project.width} height={project.height} sizes="(min-width: 900px) 62vw, 92vw" />
                </a>
                <div className="piece-text">
                  <h3>{project.name}</h3>
                  <p>{project.about}</p>
                  <p className="piece-built">{project.built}</p>
                  <p className="links">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}>
                      Open it <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    {project.story && <Link href={project.story} aria-label={`How I built ${project.name}`}>How I built it</Link>}
                    <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} source code`}>Code</a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="coding" className="coding">
          <div className="wrap">
            <h2 className="title">Coding contests</h2>
            <p className="lead">Mostly in Python. This thread is my Codeforces rating after every contest.</p>
            <Climb />
            <ul className="sites">
              {coding.map((site) => (
                <li key={site.name}>
                  <a href={site.url} target="_blank" rel="noopener noreferrer">
                    <span className="site-name">{site.name} <ArrowUpRight size={18} aria-hidden="true" /></span>
                    <strong>{site.rating}</strong>
                    <span className="site-note">{site.note}</span>
                    <span className="site-note">@{site.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="band about">
          <div className="wrap about-grid">
            <div>
              <h2 className="title">I like the bugs nobody can explain</h2>
            </div>
            <div className="about-text">
              <p>
                A job that hangs without an error. A message that arrives twice. I read the code until I know why, fix it,
                and add a test so it stays fixed.
              </p>
              <p>
                I study AI and machine learning at Newton School of Technology in Pune, class of 2028. Since May 2026 I
                have also been a product manager intern at Tribore AI, where I turn lending work, such as judging credit
                risk, into requirements that engineers can build from.
              </p>
              <p>
                I mostly write Python, TypeScript and JavaScript, with React, Next.js and FastAPI. My fixes have also
                taken me into Java, Go, C++ and C#.
              </p>
              <p className="links">
                {elsewhere.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                ))}
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2 className="title">Have a bug like that?</h2>
            <p className="lead">I&apos;m looking for a software or AI/ML internship.</p>
            <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="actions">
              <CopyEmail email={EMAIL} />
              <ResumeLink />
            </div>
            <footer>
              <span>© 2026 Subham Sangwan</span>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
