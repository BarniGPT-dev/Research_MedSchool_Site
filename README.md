# C2 Research Roadmap (live site)

Live dashboard for the 6-member C2 final-year research group (Hayat Medical College × Zewditu Memorial Hospital): barnigpt-dev.github.io/Research_MedSchool_Site

- React/Vite app built to static files (`index.html`, `assets/`, `src/assets/`) — hosted free on GitHub Pages.
- Data: `data/roadmap.json` (envelope `{data, meta}`) — **the research bot updates this file via verified commits**; that is how the site stays live.
- Access: members verify by Telegram code (auth served by the bot on Cloud Run). Unlisted + noindex; first names only.
- Source app: `website-src/` in the private repo `Research_MedSchool`. Edit there, `bun run build`, copy `dist/` here.
