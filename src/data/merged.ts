import merged from "./merged.json";

export type Merged = { repo: string; number: number; title: string; date: string };

/** Pull requests merged into Apache and Microsoft projects, oldest first. */
export const MERGED: Merged[] = merged;

export const PROJECTS = [
  { repo: "apache/airflow", name: "Apache Airflow", what: "Runs scheduled data jobs", color: "#86b7a5" },
  { repo: "apache/iggy", name: "Apache Iggy", what: "Streams messages between programs", color: "#7799c4" },
  { repo: "apache/polaris", name: "Apache Polaris", what: "Keeps track of data tables", color: "#41828a" },
  { repo: "apache/sedona", name: "Apache Sedona", what: "Works with map data", color: "#ecca85" },
  { repo: "apache/iceberg-cpp", name: "Apache Iceberg", what: "Stores very large tables", color: "#2f4350" },
  { repo: "apache/doris-website", name: "Apache Doris", what: "Docs for a fast database", color: "#93a7ae" },
  { repo: "microsoft/vscode-cpptools", name: "Microsoft VS Code C/C++", what: "Debugs C++ in VS Code", color: "#d8929c" },
  { repo: "microsoft/MIEngine", name: "Microsoft MIEngine", what: "The debugger behind it", color: "#9d90c6" },
];

/** Rounded down, so it stays true as more get merged. */
export const TOTAL = `${Math.floor(merged.length / 10) * 10}+`;

export function colorOf(repo: string) {
  return PROJECTS.find((project) => project.repo === repo)?.color ?? "#22282d";
}

export function linkTo({ repo, number }: Merged) {
  return `https://github.com/${repo}/pull/${number}`;
}

export function positionOf(number: number) {
  return MERGED.findIndex((pull) => pull.number === number);
}
