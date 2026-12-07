export type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  flow: [string, string, string];
  github: string | null;
  demo: string | null;
};

export const projects: Project[] = [
  {
    slug: "library",
    title: "Librarium - Library Management System",
    description:
      "A full-stack online library management system with a Node.js / Express.js backend and a MongoDB database.",
    technologies: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Angular", "Bootstrap"],
    flow: ["Angular", "Express.js", "MongoDB"],
    github: "https://github.com/Shaimaa-mahm0ud/Library-Management-System-.git",
    demo: null,
  },
  {
    slug: "spendo",
    title: "Spendo — Budget Management Application",
    description:
    "A Django-based personal finance application for tracking income and expenses, managing financial goals, and viewing financial data through a dashboard. Developed from the ground up, covering project scoping, requirements analysis, system and database design, and implementation.",    technologies: ["Python", "Django", "SQL", "SQLite"],
    flow: ["Browser", "Django", "SQLite"],
    github: "https://github.com/moabdulhakim/budgeting.git",
    demo: null,
  },
  {
    slug: "workspace",
title: "Smart Corporate Workspace & Resource Hub",
description:
  "A Flask-based application for managing workspace resources, reservations, members, and equipment, including database design and implementation from the ground up.",
    technologies: ["Python", "Flask", "SQL", "Bootstrap"],
    flow: ["Bootstrap", "Flask", "SQL"],
    github: "https://github.com/Shaimaa-mahm0ud/workspace_system.git",
    demo: null,
  },
  {
  slug: "hospital-emergency-room",
  title: "Hospital Emergency Room Simulation",
  description:
    "A Java application simulating hospital emergency room operations through patient management and an interactive JavaFX interface.",
  technologies: ["Java", "JavaFX"],
  flow: ["Java", "OOP", "JavaFX"],
  github: "https://github.com/Sama-Salem/Hospital-Emergency-Room-Simulation",
  demo: null,
  },
];
