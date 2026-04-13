# Automation projects — Docusaurus docs

Static documentation site summarizing three projects (post-processing pipeline, LangGraph PG Agent, VS Code completion capture). Ready to deploy to **Vercel** or any static host.

## Local development

Requires **Node.js 20+**.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) — the **Overview** doc is served at `/` (no separate marketing homepage).

## Production build

```bash
npm run build
npm run serve
```

Output is written to `build/`.

## Deploy on Vercel

1. Push this folder (or a repo containing it) to GitHub.  
2. In [Vercel](https://vercel.com), **New Project** → import the repo.  
3. Set **Root Directory** to `automation-projects-docs` if the repo contains other folders.  
4. Framework preset: Vercel often auto-detects static sites; if needed use **Other** with:
   - Build: `npm run build`
   - Output: `build`
5. After the first deploy, update `docusaurus.config.ts` → `url` to your production URL (e.g. `https://your-project.vercel.app`) so canonical links and OG metadata are correct.

`vercel.json` in this folder pins build/output for consistency.

## Customize

- **Content:** `docs/intro.md` and `docs/projects/*.md`  
- **Sidebar order:** `sidebars.ts`  
- **Site title / footer links:** `docusaurus.config.ts`  
- **Landing route:** `docs/intro.md` with `slug: /` (docs use `routeBasePath: '/'` in `docusaurus.config.ts`).

## License

Private documentation mirror; align with your source repositories’ licenses.
