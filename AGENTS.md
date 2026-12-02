# AGENTS.md - Architectural Rules & Sub-Agent Swarm Configuration

## General Rules

1. **Always run context reconnaissance before any edits.** Read existing files, git status, branch, and relevant surrounding code before making changes. Never edit blindly.
2. **Enforce clean modular code.** Keep functions small and focused, separate concerns, and avoid duplicated logic. Prefer pure functions over side effects.
3. **Strict TypeScript / modern frontend standards.** Use TypeScript for all new code. Prefer functional components, hooks, and modern React patterns. Use ESLint and Prettier configured in the project.
4. **Clear git commits.** Write descriptive commit messages (imperative mood, < 72 chars). Split logical changes into separate commits. Never commit automatic formatting or node_modules changes.

5. **Modular Separation of Concerns.** Keep data logic in `assets/js/data.js`, UI rendering in `assets/js/main.js`, and styling in `assets/css/styles.css`. Edits to one area should not require changes to the others. This enables parallel agent work and clear git history.

## Sub-Agent Swarm Workflow

When working on this project, the following custom sub-agents are available for parallel dispatch:

| Agent | Role |
|-------|------|
| `architect` | Read‑only / planning sub‑agent. Responsible for system design, file‑structure overview, architecture diagrams, and technology‑stack decisions. Does **not** modify files directly. |
| `ui-builder` | Front‑end specialist. Handles responsive UI, layout, animations, styling, and component implementation in TypeScript/React. |
| `content-engineer` | Copywriting, SEO metadata, structured data, and project showcase logic. Manages content files, blog posts, portfolio entries, and SEO configuration. |
| `qa-reviewer` | Code review, accessibility (a11y), performance, and build verification. Runs checks, validates TypeScript, lints, and ensures deploy‑ready quality. |

### Dispatching Sub‑Agents

- Use the `subagent` tool to spawn an agent, e.g.:

  ```bash
  subagent:type=architect --prompt "Outline the directory structure and suggest a page flow for a new portfolio section."
  ```

- Multiple agents may be started concurrently; they run in separate sessions and report back via `<background-result>` messages.
- After each agent finishes, review its output before proceeding with any file edits.

### Workflow Example

1. **Architect** produces a design brief or file‑structure map.
2. **UI‑Builder** creates component mock‑ups or styles based on the brief.
3. **Content‑Engineer** writes copy and adds SEO metadata.
4. **QA‑Reviewer** validates the implementation, runs linting, and confirms accessibility.

All edits must follow the rules in this file, and each change should be committed clearly once all relevant agents have signed off.
