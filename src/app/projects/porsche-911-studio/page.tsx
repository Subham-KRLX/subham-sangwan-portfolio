import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const repository = "https://github.com/Subham-KRLX/Porsche-premium-car-experience";
const source = `${repository}/blob/d2dd1aad21cbb108b408d231aaabf1691fd96dd3`;

export const metadata: Metadata = {
  title: "Porsche Ignition Case Study",
  description: "How I built a 3D 1975 911 Turbo that you start, drive, take apart and paint in the browser.",
  alternates: { canonical: "/projects/porsche-911-studio" },
  openGraph: {
    title: "Porsche Ignition | Subham Sangwan",
    description: "How I built a 3D 911 Turbo that you start, drive and take apart in the browser.",
    url: "/projects/porsche-911-studio",
  },
  twitter: {
    title: "Porsche Ignition | Subham Sangwan",
    description: "How I built a 3D 911 Turbo that you start, drive and take apart in the browser.",
  },
};

export default function PorscheCaseStudy() {
  return (
    <div className="study">
      <a href="#case-study" className="skip-link">Skip to case study</a>
      <header className="bar">
        <Link href="/" className="bar-name">Subham Sangwan</Link>
        <nav aria-label="Case study"><Link href="/#projects">All projects</Link></nav>
      </header>

      <main id="case-study" tabIndex={-1}>
        <article>
          <header className="study-head">
            <h1 className="title">Porsche Ignition</h1>
            <p className="lead">Hold a button and a 1975 911 Turbo starts. After that, your scroll drives it.</p>
            <p className="links">
              <a href="https://porsche-premium-car-experience-three.vercel.app/" target="_blank" rel="noopener noreferrer">
                Open it <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={repository} target="_blank" rel="noopener noreferrer">Code</a>
            </p>
          </header>

          <figure className="study-photo">
            <Image src="/projects/porsche-workshop.webp" alt="A red 911 Turbo lifted apart, with its engine glowing behind the rear wheels" width={1600} height={1000} priority sizes="(min-width: 1200px) 1100px, 92vw" />
            <figcaption>The workshop. Scrolling lifts the body off and puts it back.</figcaption>
          </figure>

          <div className="study-text">
            <section aria-labelledby="scroll">
              <h2 id="scroll">One number moves everything</h2>
              <p>
                How far you scroll becomes a number from 0 to 1. The camera, the lights, the tunnel and the rev counter
                all read that one number. The maths lives in a file with no 3D in it, so the tests can check it
                without opening a browser.
              </p>
            </section>

            <section aria-labelledby="sound">
              <h2 id="sound">The engine is not a recording</h2>
              <p>
                The browser makes the sound from the rhythm of six cylinders firing, and it follows the rev counter.
                It only starts after you press and hold, and there is a mute button.
              </p>
            </section>

            <section aria-labelledby="one-car">
              <h2 id="one-car">One car, three pages</h2>
              <p>
                The opening, the studio and the workshop share the same 3D scene. The studio changes its paint,
                wheels and ride height, and the workshop sets how far apart the parts are. The car you paint on the first
                page is waiting in the studio.
              </p>
            </section>

            <section aria-labelledby="slow">
              <h2 id="slow">When 3D is too much to ask</h2>
              <p>
                Touch devices get a lighter car. Browsers without 3D get photos. People who ask their device for less
                motion do not have to hold the button, and nothing glides.
              </p>
            </section>

            <section aria-labelledby="limits">
              <h2 id="limits">What it is not</h2>
              <p>
                This is not an official Porsche service. The car model is by Karol Miklas, and I repainted and
                trimmed it. The engine inside is a simple shape I made. Saved cars stay in one browser and do not
                sync to another device. The shop does not sell anything, and the drive form does not send anything.
              </p>
            </section>

            <section aria-labelledby="references">
              <h2 id="references">Read the code</h2>
              <ul>
                <li><a href={`${source}/src/lib/ignition.ts`}>The scroll maths</a></li>
                <li><a href={`${source}/src/lib/engine-sound.ts`}>The engine sound</a></li>
                <li><a href={`${source}/src/lib/workshop.ts`}>Taking the car apart</a></li>
                <li><a href={`${source}/src/lib/studio.ts`}>Saving cars in the browser</a></li>
                <li><a href={`${source}/public/models/README.md`}>Credits for the car and photos</a></li>
              </ul>
            </section>
          </div>
        </article>
      </main>
      <footer className="study-foot">
        <Link href="/#projects">All projects</Link>
      </footer>
    </div>
  );
}
