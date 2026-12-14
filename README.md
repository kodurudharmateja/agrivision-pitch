# AgriVision AI: presentation website

A React (Vite) website that pitches **AgriVision AI**, a platform that detects crop diseases from leaf photos and identifies soil type to recommend crops.

It works like a slide deck: 13 full-screen sections with real video backgrounds, an interactive product demo, the tech stack, architecture, roadmap and team.

## Tech used

| Layer | Tools |
|---|---|
| UI | React 18, JSX, CSS3 (custom properties, grid, flexbox, animations) |
| Build tool | Vite 6 |
| Language | JavaScript (ES modules) |
| Hosting | Vercel (static site) |
| Source control | Git + GitHub |

No environment variables, API keys or backend are needed. It is a static site.

## 1. Install once on your computer

1. **Node.js 20 LTS** (includes npm): https://nodejs.org. Choose the **LTS** installer.
   Check in the VS Code terminal:
   ```bash
   node -v    # should print v20.x (anything 18 or newer works)
   npm -v
   ```
2. **Git**: https://git-scm.com/downloads. Check with `git --version`.
3. **VS Code**: https://code.visualstudio.com (optional extension: "ES7+ React/Redux/React-Native snippets").
4. A free **GitHub** account and a free **Vercel** account (sign up on Vercel with GitHub).

## 2. Run it locally

Unzip the project, then in VS Code use **File > Open Folder** and select `agrivision-pitch`. Open the terminal with **Ctrl + `**.

```bash
npm install        # downloads React, Vite and the React plugin (creates node_modules)
npm run dev        # starts the dev server at http://localhost:5173
```

Other commands:

```bash
npm run build      # makes the production build in /dist
npm run preview    # serves /dist at http://localhost:4173 to test the build
```

## 3. Push to GitHub

Create an **empty** repository on github.com (no README, no .gitignore), for example `agrivision-pitch`. Then:

```bash
git init
git add .
git commit -m "AgriVision AI presentation site"
git branch -M main
git remote add origin https://github.com/<your-username>/agrivision-pitch.git
git push -u origin main
```

The first push opens a GitHub sign-in window. The whole project is about 10 MB, well under GitHub's 100 MB per-file limit, so no Git LFS is needed.

## 4. Deploy on Vercel

1. Go to https://vercel.com/new and click **Import** next to your `agrivision-pitch` repository.
2. Vercel auto-detects the settings. Check they read:
   - Framework Preset: **Vite**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - Environment Variables: **none**
3. Click **Deploy**. In about a minute you get a live link like `https://agrivision-pitch.vercel.app`.

Every `git push` to `main` redeploys automatically.

## Presenting

| Key | Action |
|---|---|
| Arrow keys / Space / Page Up / Page Down | Next or previous section |
| Home / End | First or last section |
| N | Show or hide speaker notes |
| F | Full screen |

Tip: open the site once before presenting so the videos are cached.

## Project structure

```
agrivision-pitch/
├─ index.html                 Page shell, fonts, favicon
├─ package.json               Scripts and dependencies
├─ vite.config.js             Vite + React plugin
├─ public/
│  ├─ favicon.svg
│  └─ media/                  Videos (.mp4), video posters and leaf photos (.jpg)
└─ src/
   ├─ main.jsx                React entry point
   ├─ App.jsx                 Puts all sections together
   ├─ data/content.js         ALL text and data (edit here to change content)
   ├─ hooks/usePresentation.js  Slide navigation, keyboard, lazy video playback
   ├─ styles/global.css       All styling
   └─ components/             One file per section, plus ui.jsx helpers
```

To change any wording, edit `src/data/content.js` (or the section's component) and save. The dev server updates instantly.

## Media credits

- Video clips: Mixkit (https://mixkit.co), free under the Mixkit License.
- Leaf photos: samples from the PlantVillage dataset (Hughes and Salathé, 2015).
- Statistics: FAO, Food and Agriculture Organization of the United Nations.
