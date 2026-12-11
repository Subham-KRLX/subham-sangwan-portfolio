export type Project = {
  name: string;
  about: string;
  built: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  url: string;
  code: string;
  story?: string;
};

const GITHUB = "https://github.com/Subham-KRLX";

export const projects: Project[] = [
  {
    name: "Porsche Ignition",
    about: "Hold a button to start a 1975 911 Turbo, then scroll to drive it, take it apart and paint it.",
    built: "Next.js, Three.js, Web Audio",
    image: "/projects/porsche.webp",
    width: 1600,
    height: 1000,
    alt: "A yellow 911 Turbo in the Porsche Ignition studio, beside its paint and wheel choices",
    url: "https://porsche-premium-car-experience-three.vercel.app/",
    code: `${GITHUB}/Porsche-premium-car-experience`,
    story: "/projects/porsche-911-studio",
  },
  {
    name: "VinoPredict",
    about: "Enter a wine's lab readings and it estimates how tasters would rate it. It also tells you how often it is wrong.",
    built: "scikit-learn, FastAPI, React",
    image: "/projects/wine.webp",
    width: 1600,
    height: 1000,
    alt: "The VinoPredict home page, with a wine bottle beside the words Taste, measured",
    url: "https://wine-quality-predictor-pi.vercel.app/",
    code: `${GITHUB}/Wine-quality-predictor-`,
    story: "/projects/wine-quality-predictor",
  },
  {
    name: "Property Valuation Advisor",
    about: "Estimates what a house is worth and shows similar sales. A team project: I worked on the model, the app and its checks.",
    built: "Python, Random Forest, Streamlit",
    image: "/projects/property.webp",
    width: 1600,
    height: 920,
    alt: "The property advisor, with a form for a house and its estimated value",
    url: "https://subham-property-advisor.streamlit.app/",
    code: `${GITHUB}/property-valuation-agentic-advisor`,
  },
  {
    name: "Evolving Pointer",
    about: "A dragon that chases your mouse. No libraries, just for fun.",
    built: "HTML, CSS, JavaScript",
    image: "/projects/dragon.webp",
    width: 1060,
    height: 800,
    alt: "A red and gold dragon curling across the page after the mouse pointer",
    url: "https://subham-krlx.github.io/Evolving-Pointer/",
    code: `${GITHUB}/Evolving-Pointer`,
  },
];
