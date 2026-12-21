# Akanksha · Portfolio

Personal portfolio built with React 19, TypeScript, Vite, Tailwind CSS 4, Motion, React Router, React Hook Form and Zod.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |

## Editing content

All content lives in `src/data/`. Components never hard-code it.

| File | Contents |
| --- | --- |
| `site.ts` | Name, headline, social links, resume path, availability flag, nav items |
| `experience.ts` | Timeline entries |
| `projects.ts` | Project cards and case-study pages (`/projects/:slug`) |
| `skills.ts` | Skill categories |
| `profile.ts` | About text, education, highlights, "What I do" |

Things that only appear once you configure them, so the site never shows a dead button:

- **LinkedIn / Email**: set in `socials` in `src/data/site.ts`.
- **Resume**: put your PDF at `public/resume.pdf`. The "Download Resume" buttons appear automatically.
- **Contact form**: clicking "Send message" emails the message to `socials.email` through [FormSubmit](https://formsubmit.co). The visitor's address is set as reply-to. The first submission from a new site address (for example after deploying) may send a one-time activation email; click its link once. To use another service such as Formspree, set `VITE_CONTACT_ENDPOINT`.
- **Live demo links**: set `liveUrl` on a project.
- **Real screenshots**: add images to `public/` and list them in a project's `screenshots`. Until then, an illustrated mockup of the app is shown.
- **"Open to opportunities" badge**: set `availableForWork: true`.

## Deploying to Vercel

Import the repo in Vercel. It detects Vite automatically (build: `npm run build`, output: `dist`). `vercel.json` rewrites deep links such as `/projects/nexa` to the SPA.
