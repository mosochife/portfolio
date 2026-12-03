// assets/js/data.js — Portfolio data for Ochife Moses (mosochife)
// Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder
// Based in Otukpo, Nigeria | Building tools that solve real problems | Available for hire

// Personal info
export const PERSON = {
  name: 'Ochife Moses',
  tagline: 'Building tools that solve real problems',
  role: 'Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder',
  location: 'Otukpo, Nigeria',
  email: 'ochife.moses@example.com',
  github: 'https://github.com/mosochife',
  availability: 'Available for hire',
};

// Professional social / public links
export const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/mosochife', icon: 'github' },
  { label: 'Email', url: 'mailto:ochife.moses@example.com', icon: 'email' },
];

// Core tech stack — Python Developer, AI Workflows, and Full-Stack Web Engineering focused
export const TECH_STACK = [
  { name: 'Python', category: 'backend', level: 'Expert' },
  { name: 'JavaScript', category: 'frontend', level: 'Expert' },
  { name: 'TypeScript', category: 'frontend', level: 'Expert' },
  { name: 'React', category: 'frontend', level: 'Expert' },
  { name: 'Node.js', category: 'backend', level: 'Expert' },
  { name: 'Agentic AI Orchestration', category: 'backend', level: 'Intermediate' },
  { name: 'HTML5', category: 'frontend', level: 'Expert' },
  { name: 'CSS3', category: 'frontend', level: 'Expert' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Expert' },
  { name: 'Git', category: 'devops', level: 'Expert' },
  { name: 'Docker', category: 'devops', level: 'Expert' },
  { name: 'Kubernetes', category: 'devops', level: 'Intermediate' },
  { name: 'AWS', category: 'cloud', level: 'Intermediate' },
];

// Featured projects — curated for Ochife Moses's Full-Stack & Frontend engineering practice
export const PROJECTS = [
  {
    id: 1,
    title: 'Agentic Developer Portfolio & OpenCode Swarm',
    description: 'Multi-agent orchestrated portfolio engineered with OpenCode v2 concurrent sub-agents (architect, ui-builder, content-engineer, qa-reviewer), modular ES6+ JS, and Tailwind CSS. Demonstrates agentic development workflows and clean modular separation of concerns.',
    category: 'Full-Stack',
    tech: ['OpenCode v2', 'Tailwind CSS', 'ES6+', 'Modular JS', 'IntersectionObserver'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-agentic-portfolio.svg',
    demo: 'https://mosochife.github.io/portfolio/',
    repo: 'https://github.com/mosochife/portfolio',
  },
  {
    id: 2,
    title: 'Fintech Dashboard for African Markets',
    description: 'A secure, responsive admin dashboard enabling real‑time transaction monitoring and analytics for cross‑border payments in African markets.',
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-fintech-dashboard.svg',
    demo: 'https://fintech-dashboard-demo.vercel.app',
    repo: 'https://github.com/mosochife/fintech-dashboard',
  },
  {
    id: 3,
    title: 'React Frontend Toolkit',
    description: 'A collection of reusable React components, hooks, and utility functions designed for rapid frontend prototyping and production-grade web applications.',
    category: 'Frontend',
    tech: ['React', 'TypeScript', 'Vite', 'React Query', 'Tailwind CSS'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-react-toolkit.svg',
    demo: 'https://react-toolkit-demo.vercel.app',
    repo: 'https://github.com/mosochife/react-toolkit',
  },
];

// SEO configuration
export const SEO = {
  title: 'Ochife Moses — Developer Portfolio',
  description: 'Portfolio of Ochife Moses, Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder based in Otukpo, Nigeria showcasing full-stack web architecture and AI-orchestrated workflows.',
  canonical: 'https://mosochife.github.io/portfolio/',
};