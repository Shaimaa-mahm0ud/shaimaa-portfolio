export type SkillGroup = { title: string; note: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend development",
    note: "Servers and APIs",
    items: ["Node.js", "Express.js", "Django", "Flask", "RESTful APIs"],
  },
  {
    title: "Databases",
    note: "Document and relational",
    items: ["MongoDB", "MySQL", "SQLite", "SQL"],
  },
  {
    title: "Programming languages",
    note: "Day-to-day code",
    items: ["Python", "JavaScript", "TypeScript", "C++", "Java", "SQL"],
  },
  {
    title: "Core concepts and tools",
    note: "Foundations",
    items: ["Object-Oriented Programming", "Data Structures and Algorithms", "Problem Solving", "Git and GitHub", "Debugging"],
  },
  {
    title: "Tools and technologies",
    note: "Workflow and environment",
    items: ["Postman", "Bash", "Linux", "Kali Linux"],
  },
  {
    title: "Web technologies",
    note: "Front end",
    items: ["HTML", "CSS", "Bootstrap", "Angular", "React", "Next.js"],
  },
];
