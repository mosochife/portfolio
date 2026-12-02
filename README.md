# mosochife Developer Portfolio

A sleek, dark-first modern developer portfolio showcasing scalable web and enterprise software projects, built by mosochife — a Nigerian full‑stack developer based in Lagos.

## 🏗️ Architecture & Modular Separation

This portfolio is structured with a clean separation of concerns, enabling parallel development and easy customization:

| Directory | Purpose |
|-----------|---------|
| `assets/js/data.js` | **Data layer** — Personal info, tech stack, projects, social links. Update anytime to add new projects or change contact details. |
| `assets/js/main.js` | **UI renderer** — Imports data from `data.js` and renders all sections (nav, hero, about, projects, contact). Handles theme toggle, scroll-reveal animations, project modals, and scroll-to-top functionality. |
| `assets/css/styles.css` | **Styling** — Tailwind CSS via Play CDN with dark-first theme, glassmorphic navbar, custom animations, and focus-visible states. |
| `index.html` | **Shell** — SEO meta tags, OpenGraph, JSON‑LD structured data, and Tailwind CDN. All dynamic content is rendered by `main.js`. |
| `AGENTS.md` | **Agent swarm rules** — Defines architectural rules and four specialized sub‑agents (`architect`, `ui-builder`, `content-engineer`, `qa-reviewer`) for concurrent workflow. |
| `.opencode/agents/` | **OpenCode sub‑agent definitions** — YAML‑frontmatter Markdown files for native OpenCode v2 sub‑agent dispatch. |

### How to Add/Edit Projects

1. Open `assets/js/data.js`.
2. Locate the `PROJECTS` array.
3. Add or modify project objects following the existing schema:
   - `title`, `description`, `category`, `tech`, `image`, `demo`, `repo`
4. Run `python3 -m http.server 8081` to preview changes.
5. Commit and push to deploy.

### Local Preview

```bash
# 1. Serve the portfolio locally
python3 -m http.server 8081

# 2. Open in your browser
open http://localhost:8081
# or: visit http://127.0.0.1:8081 in your browser
```

The server will serve all files from the current directory. Changes to `data.js` are reflected instantly since `main.js` imports data at runtime.

### Deploy to GitHub Pages

This portfolio is configured for one‑click GitHub Pages deployment:

1. Push `main` to `origin`: `git push origin main`
2. Go to **Settings → Pages** → Select branch `main` / root `/(root)`
3. The site will be published at `https://mosochife.github.io/portfolio/`

## 🤖 Sub-Agent Swarm

This project uses OpenCode v2 concurrent sub-agents for parallel development. See `AGENTS.md` for rules and `.opencode/agents/` for agent definitions.

Agents available:
- `architect` — System design, file‑structure mapping, clean modular architecture (read‑only)
- `ui-builder` — Responsive UI, Tailwind CSS styling, dark/light theme, micro‑interactions
- `content-engineer` — SEO metadata, structured data, copy with `// TODO: Director customize` comments
- `qa-reviewer` — Accessibility, performance, build verification, HTTP smoke test

## 📦 Built With

- **HTML5** — Semantic markup, accessible structure
- **Tailwind CSS** — Via Play CDN, dark-first configuration, custom theme toggle
- **ES6+ JavaScript** — Modular architecture, IntersectionObserver animations
- **Google Fonts** — Inter + DM Sans
- **JSON‑LD** — Person schema for search engines
- **OpenCode v2** — Sub‑agent swarm workflow