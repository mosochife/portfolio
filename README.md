# Ochife Moses Developer Portfolio

A sleek, dark-first modern developer portfolio showcasing full-stack web architecture and AI-orchestrated workflows, built by **Ochife Moses** — a Nigerian Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder based in Otukpo.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-https%3A%2F%2Fmosochife.github.io%2Fportfolio-brightgreen?style=for-the-badge)](https://mosochife.github.io/portfolio/)
[![Tech Stack](https://img.shields.io/badge/Tech%20Stack-HTML5%20%7C%20Tailwind%20CSS%20%7C%20Vanilla%20ES6%2B%20JS-ff69b4?style=for-the-badge)](https://mosochife.github.io/portfolio/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](https://opensource.org/licenses/MIT)

---

## 📦 Live Preview

<div align="center">
  <a href="https://mosochife.github.io/portfolio/" target="_blank">
    <img src="assets/img/preview.png" alt="Portfolio Preview" width="400"/>
  </a>
  <p><em>Drop a real screenshot into <code>assets/img/preview.png</code> to replace this placeholder.</em></p>
</div>

*If the image appears broken, simply add a 800×400px PNG/JPEG of the homepage and commit — the path is pre‑configured and zero‑maintenance.*

---

## 🤝 Connect & Contact

| Medium | Link |
|--------|------|
| **GitHub** | [https://github.com/mosochife](https://github.com/mosochife) |
| **LinkedIn** | [https://www.linkedin.com/in/ochife-moses](https://www.linkedin.com/in/ochife-moses) |
| **Portfolio** | [https://mosochife.github.io/portfolio/](https://mosochife.github.io/portfolio/) |
| **Email** | <ochifemoses1988@gmail.com> |
| **CV** | [Ochife_Moses_Internship_CV.pdf](assets/docs/Ochife_Moses_Internship_CV.pdf) |

*Feel free to reach out for collaborations, remote roles, or mentorship opportunities within the African tech ecosystem. Your CV is also available for download below.*

---

## 🏗️ Architecture & Modular Separation

This portfolio is structured with a clean separation of concerns, enabling parallel development and easy customization:

| Directory | Purpose |
|-----------|---------|
| `assets/js/data.js` | **Data layer** — Personal info, tech stack, projects, social links. Update anytime to add new projects or change contact details. |
| `assets/js/main.js` | **UI renderer** — Imports data from `data.js` and renders all sections (nav, hero, about, projects, contact). Handles theme toggle, scroll‑reveal animations, project modals, and scroll‑to‑top functionality. |
| `assets/css/styles.css` | **Styling** — Tailwind CSS via Play CDN with dark‑first theme, glassmorphic navbar, custom animations, and focus‑visible states. |
| `index.html` | **Shell** — SEO meta tags, OpenGraph, JSON‑LD structured data, and Tailwind CDN. All dynamic content is rendered by `main.js`. |
| `AGENTS.md` | **Agent swarm rules** — Defines architectural rules and four specialized sub‑agents (`architect`, `ui‑builder`, `content‑engineer`, `qa‑reviewer`) for concurrent workflow. |
| `.opencode/agents/` | **OpenCode sub‑agent definitions** — YAML‑frontmatter Markdown files for native OpenCode v2 sub‑agent dispatch. |

### About Ochife Moses

**Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder**

Based in Otukpo, Nigeria. I build full-stack web applications and AI-orchestrated frontend systems that power modern businesses. My focus is on Python-driven AI workflows, responsive frontend architecture, and open-source tooling that lowers the barrier to entry for African developers. I'm available for remote work, freelance projects, or full-time roles that impact the African tech ecosystem.

### How to Add/Edit Projects

1. Open `assets/js/data.js`.
2. Locate the `PROJECTS` array.
3. Add or modify project objects following the existing schema:
   - `title`, `description`, `category`, `tech`, `image`, `demo`, `repo`
4. Run `python3 -m http.server 8081` to preview changes.
5. Commit and push to deploy.

---

## � Local Development

```bash
# 1. Serve the portfolio locally
python3 -m http.server 8081

# 2. Open in your browser
open http://localhost:8081
# or: visit http://127.0.0.1:8081 in your browser
```

The server will serve all files from the current directory. Changes to `data.js` are reflected instantly since `main.js` imports data at runtime.

---

## 📦 Deploy to GitHub Pages

This portfolio is configured for one‑click GitHub Pages deployment:

1. Push `main` to `origin`: `git push origin main`
2. Go to **Settings → Pages** → Select branch `main` / root `/(root)`
3. The site will be published at `https://mosochife.github.io/portfolio/`

---

## 🤖 Sub‑Agent Swarm

This project uses OpenCode v2 concurrent sub‑agents for parallel development. See `AGENTS.md` for rules and `.opencode/agents/` for agent definitions.

Agents available:
- `architect` — System design, file‑structure mapping, clean modular architecture (read‑only)
- `ui‑builder` — Responsive UI, Tailwind CSS styling, dark/light theme, micro‑interactions
- `content‑engineer` — SEO metadata, structured data, copy with `// TODO: Director customize` comments
- `qa‑reviewer` — Accessibility, performance, build verification, HTTP smoke test

---

## 📦 Built With

- **HTML5** — Semantic markup, accessible structure
- **Tailwind CSS** — Via Play CDN, dark‑first configuration, custom theme toggle
- **ES6+ JavaScript** — Modular architecture, IntersectionObserver animations
- **Google Fonts** — Inter + DM Sans
- **JSON‑LD** — Person schema for search engines
- **OpenCode v2** — Sub‑agent swarm workflow

### 📬 Salutia
**Multi-tenant greeting and announcement platform built for Nigerian schools and hotels to send AI-drafted seasonal greetings and notices via Email and DND-compliant SMS, featuring consent tracking, +234 CSV contact imports, and 160-character GSM-7 SMS guardrails.**
- **Tech Stack**: Python, Flask, SQLAlchemy, Tailwind CSS, Brevo & Termii APIs, Pytest
- **Repo**: https://github.com/mosochife/Salutia
- **Demo**: https://salutia.vercel.app

## 🧮 Scientific Voice Calculator
A hands-free scientific calculator powered by speech recognition (`Web Speech API`) and mathematical expression parsing for rapid voice-driven calculations. Built with Python, TensorFlow.js, and Tailwind CSS.