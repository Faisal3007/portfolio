# Faisal Phansopkar — Developer Portfolio

Modern, responsive portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content (No Component Edits Needed)

All portfolio data lives in `src/data/` and static assets in `public/assets/`:

| What to update | File |
| --- | --- |
| Name, bio, email, LinkedIn/GitHub URLs, Web3Forms key | `src/data/personal.ts` |
| Resume / CV PDF (automatically updates all Download & Preview buttons) | `public/assets/resume.pdf` |
| Profile photo | `public/assets/photo.png` |
| Skills & categories | `src/data/skills.ts` |
| Projects (add an object to `projectsData`, set `githubUrl` / `liveUrl`) | `src/data/projects.ts` |
| Education & Samsung Innovation Campus timeline | `src/data/education.ts` |
| Internships & experience | `src/data/experience.ts` |
