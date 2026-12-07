import {
  siAngular, siBootstrap, siCplusplus, siCss, siDjango, siExpress, siFlask, siGit, siGithub,
  siGnubash, siHtml5, siJavascript, siKalilinux, siLinux, siMongodb, siMysql, siNextdotjs, siNodedotjs,
  siOpenjdk, siPostman, siPython, siReact, siSqlite, siTypescript,
} from "simple-icons";

type Mark = { path: string; color: string };
const brand = (icon: { path: string; hex: string }, color = `#${icon.hex}`): Mark => ({ path: icon.path, color });

const brands: Record<string, Mark[]> = {
  Python: [brand(siPython, "#5a9fd4")],
  JavaScript: [brand(siJavascript)],
  "C++": [brand(siCplusplus, "#659ad2")],
  Java: [brand(siOpenjdk, "#f89820")],
  "Node.js": [brand(siNodedotjs)],
  "Express.js": [brand(siExpress, "#e6edf1")],
  Django: [brand(siDjango, "#44b78b")],
  Flask: [brand(siFlask)],
  MongoDB: [brand(siMongodb)],
  MySQL: [brand(siMysql, "#6ba5c9")],
  SQLite: [brand(siSqlite, "#5bb4e5")],
  "Git and GitHub": [brand(siGit), brand(siGithub, "#e6edf1")],
  Postman: [brand(siPostman)],
  Bash: [brand(siGnubash)],
  Linux: [brand(siLinux)],
  "Kali Linux": [brand(siKalilinux, "#7fa9c4")],
  HTML: [brand(siHtml5)],
  CSS: [brand(siCss, "#a678d4")],
  Bootstrap: [brand(siBootstrap, "#a98eda")],
  Angular: [brand(siAngular, "#f0466e")],
  React: [brand(siReact)],
  "Next.js": [brand(siNextdotjs, "#e6edf1")],
  TypeScript: [brand(siTypescript, "#4b9be0")],
};

const concepts: Record<string, string> = {
  "RESTful APIs": "M8 4 3 12l5 8M16 4l5 8-5 8M10 12h4",
  SQL: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  "Object-Oriented Programming": "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm-8 4.5 8 4.5 8-4.5M12 12v9",
  "Data Structures and Algorithms": "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  "Problem Solving": "M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0L15 18H9l-.5-3.500Z",
  Debugging: "M8 9a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0V9Zm4 3v7M3 8l5 3M21 8l-5 3M3 14h5m8 0h5M4 20l5-3m11 3-5-3",
};

export default function SkillIcon({ name }: { name: string }) {
  const marks = brands[name];
  if (marks) {
    return marks.map((mark) => (
      <svg key={mark.path} width="16" height="16" viewBox="0 0 24 24" fill={mark.color} aria-hidden="true">
        <path d={mark.path} />
      </svg>
    ));
  }
  if (!concepts[name]) return null;
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={concepts[name]} />
    </svg>
  );
}