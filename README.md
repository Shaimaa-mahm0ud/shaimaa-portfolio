# Shaimaa M. Abdelaal's Portfolio

A personal portfolio website for **Shaimaa M. Abdelaal**, a third-year Information Systems student at Cairo University (FCAI) focused on backend development and software engineering. The site presents her background, technical skills, experience, selected projects and certifications, and lets visitors get in touch.

## Features

- **Intro sequence:** an animated loading screen followed by a page-peel transition in which a small robot pulls the page away from the bottom-right corner to reveal the Hero, whose content then rises into view one element at a time.
- **Hero:** introduction, call to action, CV download and profile portrait.
- **About:** background, education and focus areas.
- **Skills:** categorised technologies with icons (backend, databases, languages, core concepts, tools, web technologies).
- **Experience:** current role and internship details.
- **Projects:** project cards with descriptions, technology tags and GitHub links.
- **Certificates:** a timeline of certifications and training, with a viewer dialog for each certificate.
- **Contact:** email (opens Gmail Compose in a new tab), LinkedIn and GitHub links.
- **Responsive layout** with a sticky navigation bar and scroll-reveal animations.

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| UI library | [React](https://react.dev/) 19 |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | CSS Modules and a global stylesheet |
| Icons | [Simple Icons](https://simpleicons.org/) and inline SVG |
| Fonts | Inter, Space Grotesk and JetBrains Mono via [Fontsource](https://fontsource.org/) |

## Getting Started

**Requirements:** Node.js 20.9 or newer.

```bash
# install dependencies
npm install

# start the development server at http://localhost:3000
npm run dev

# type-check the project
npm run typecheck

# create a production build and run it
npm run build
npm start
```

## Project Structure

```text
My Portfolio/
├── app/
│   ├── assets/robot.svg          # robot artwork (single source, animated through CSS)
│   ├── components/
│   │   ├── common/               # Navbar, Footer, Robot, PageFlip, Reveal, Icons ...
│   │   ├── loading/              # loading screen
│   │   └── sections/             # Hero, About, Skills, Experience, Projects, Certificates, Contact
│   ├── data/                     # profile, skills, projects, experience, certificates, navigation
│   ├── globals.css               # design tokens and shared styles
│   ├── layout.tsx                # root layout, fonts and metadata
│   └── page.tsx                  # page composition
├── public/
│   ├── certificates/             # certificate images
│   ├── files/                    # CV (Shaimaa-CV.pdf)
│   └── images/                   # profile photo
├── package.json
└── tsconfig.json
```

## Customising Content

Most content lives in `app/data/`:

| Content | File |
| --- | --- |
| Name, email, social links, CV path, photo | `app/data/profile.ts` |
| Skill categories and items | `app/data/skills.ts` (icons are mapped in `SkillIcon.tsx`) |
| Projects | `app/data/projects.ts` |
| Experience | `app/data/experience.ts` |
| Certificates | `app/data/certificates.ts` (images go in `public/certificates/`) |

The About text is in `app/components/sections/About.tsx`. Place the CV at `public/files/Shaimaa-CV.pdf` so the **Download CV** button works.

## Deployment

The project is a standard Next.js application. Run `npm run build` to verify it, then deploy it to any platform that supports Next.js, such as [Vercel](https://vercel.com/), or run it on your own server with `npm start`.

## Contact

- Email: shaimaa.m.abdelaal@gmail.com
- LinkedIn: [shaimaa-abdel-aal](https://www.linkedin.com/in/shaimaa-abdel-aal/)
- GitHub: [Shaimaa-mahm0ud](https://github.com/Shaimaa-mahm0ud)
