# Noah Larsen Portfolio

A professional portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Local development

Use Node 22 (see `.nvmrc`), then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content

Project content is centralized in `data/projects.ts`. Add a project there and its case-study route will be generated automatically.

Static assets, including the downloadable resume and headshot, live in `public/`.

## Deployment

Deploy to Vercel and set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical metadata, the sitemap, and social previews use the correct domain.

## Quality checks

```bash
npm run lint
npm run build
```
