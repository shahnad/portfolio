# ✨ Animated Developer Portfolio

Vite + React + TypeScript + Framer Motion. Deploys to GitHub Pages automatically.

## Features
- Intro loader, interactive particle network, aurora blobs, film grain
- Custom cursor glow, magnetic buttons, scroll progress bar
- Letter-by-letter name reveal + typewriter roles, orbiting tech stack
- Count-up stats, animated skill bars, infinite tech marquee
- 3D tilt + spotlight project cards
- Scroll-drawn experience timeline
- Floating-label contact form (opens the visitor's email app)
- Fully responsive, respects `prefers-reduced-motion`

## Make it yours
Edit **`src/data/portfolio.ts`** — name, roles, socials, skills, projects, experience.
Put your resume at `public/resume.pdf` and set `resumeUrl: './resume.pdf'`.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Create a repo on GitHub:
   - `<username>.github.io` → site lives at `https://<username>.github.io/`
   - any other name (e.g. `portfolio`) → `https://<username>.github.io/portfolio/`
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`
   (watch it in the **Actions** tab). No extra config needed — `base: './'` in
   `vite.config.ts` works for both repo types.
