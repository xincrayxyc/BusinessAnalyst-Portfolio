# Xin Yee Cheong — Portfolio

A personal portfolio site built with Next.js 14 (App Router), TypeScript, and
plain CSS (custom properties, no CSS framework beyond Tailwind scaffolding).
Designed for free deployment on Vercel.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying to Vercel

1. Push this project to a GitHub repository (create one on GitHub, then
   `git init`, `git add .`, `git commit -m "Initial portfolio"`,
   `git remote add origin <your-repo-url>`, `git push -u origin main`).
2. Go to https://vercel.com, sign in with GitHub, and click "Add New Project."
3. Select this repository. Vercel auto-detects Next.js — no config needed.
4. Click Deploy. You'll get a free `your-project-name.vercel.app` URL.
5. Any time you push new commits to the main branch, Vercel redeploys
   automatically.

## Adding your headshot

Drop a photo into `public/about/` (jpg, png, or webp). The About section
automatically picks up the first image file it finds in that folder — no
code changes needed.

## Adding project images

Each Featured Project has its own folder under `public/projects/`:

```
public/projects/astute/          → Case 01: Astute Modernization
public/projects/pacs/            → Case 02: PACS Modernization
public/projects/einvoicing/      → Case 03: E-Invoicing Rollout
public/projects/bi/              → Case 04: Business Intelligence Projects
public/projects/dms/             → Case 05: Distributor Management System
public/projects/ev-charging/     → EV Charging Network Optimization (academic)
public/projects/stock-monitoring/→ Stock Monitoring System (academic)
public/projects/brain-tumor/     → Brain Tumor Detection (academic)
public/projects/ml-model/        → ML Model Building (academic)
public/projects/db-design/       → Database System Design (academic)
```

To wire up images once you've dropped files into a folder, open
`components/Projects.tsx` and update the relevant case's `images: []` array
(for the 5 main case files) or a side project's `image: undefined` field
(for the academic projects), pointing to the file path, e.g.
`images: ["/projects/astute/dashboard.png"]`. The layout automatically
adjusts whether there's one image or several.

## Adding a video to an academic project

Each `SideProjectData` entry in `components/Projects.tsx` also supports an
optional `video` field. Drop the video file (mp4 works best for broad
browser support) into that project's folder, e.g.
`public/projects/stock-monitoring/demo.mp4`, then set:

```ts
video: "/projects/stock-monitoring/demo.mp4",
```

If both `video` and `image` are set on the same entry, the video takes
priority and is shown instead of the image.

Keep clips short (under ~20-30 seconds, a few MB) since Vercel's free tier
has deployment size limits — for longer or larger videos, host them on
YouTube (unlisted) or a service like Cloudinary instead, and use that
external URL in the `video` field rather than a local file.

## Adding approach, challenges, and outcome detail

Open `components/Projects.tsx`. Each case file object has
`approachPending` / `challengesPending` booleans — set these to `false` and
fill in the matching `approachText` / `challengesText` fields once you have
the real write-up for that project. The "awaiting your input" placeholder
disappears automatically once `pending` is `false`.

## Project structure

```
app/
  layout.tsx       → fonts, page metadata
  page.tsx          → assembles all sections
  globals.css       → all design tokens and styles
components/
  Nav.tsx
  Hero.tsx
  About.tsx
  Education.tsx
  Experience.tsx
  Projects.tsx       → main project data + filter/expand logic
  CaseFile.tsx        → individual case file card
  SideProjectCard.tsx → academic/independent project card
  Skills.tsx
  Certifications.tsx
  Contact.tsx
  Footer.tsx
public/
  about/             → headshot goes here
  projects/<name>/    → per-project images go here
```
