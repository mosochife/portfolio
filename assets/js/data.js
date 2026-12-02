// assets/js/data.js — Portfolio data for mosochife
// Nigerian full‑stack developer building scalable web & enterprise software
// TODO: Director customize — Update with your real stats, projects, and socials

// Personal info
export const PERSON = {
  name: 'mosochife',
  tagline: 'Full‑Stack Developer | Cloud & DevOps Enthusiast',
  role: 'Software Engineer',
  location: 'Lagos, Nigeria',
  email: 'mosochife.ng@protonmail.com',
  linkedin: 'https://linkedin.com/in/mosochife',
  github: 'https://github.com/mosochife',
};

// Nigerian‑focused social/professional links
export const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/mosochife', icon: 'github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/mosochife', icon: 'linkedin' },
  { label: 'X (Twitter)', url: 'https://x.com/mosochifeNG', icon: 'twitter' },
];

// Core tech stack — weighted toward Nigerian tech community focus
export const TECH_STACK = [
  { name: 'JavaScript', category: 'frontend', level: 'Expert' },
  { name: 'TypeScript', category: 'frontend', level: 'Expert' },
  { name: 'React', category: 'frontend', level: 'Expert' },
  { name: 'Node.js', category: 'backend', level: 'Expert' },
  { name: 'Python', category: 'backend', level: 'Intermediate' },
  { name: 'Go', category: 'backend', level: 'Intermediate' },
  { name: 'Docker', category: 'devops', level: 'Expert' },
  { name: 'Kubernetes', category: 'devops', level: 'Intermediate' },
  { name: 'AWS', category: 'cloud', level: 'Intermediate' },
  { name: 'Azure', category: 'cloud', level: 'Beginner' },
];

// Featured projects — real‑world focus, placeholder images replaced with gradient SVGs
export const PROJECTS = [
  {
    id: 1,
    title: 'TaskFlow',
    description: 'A collaborative task‑management platform with real‑time sync, built for remote teams across Africa.',
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-taskflow.svg',
    demo: 'https://taskflow-demo.vercel.app',
    repo: 'https://github.com/mosochife/taskflow',
  },
  {
    id: 2,
    title: 'AfriShop',
    description: 'Cross‑border e‑commerce solution enabling African merchants to showcase and sell goods online with local payment integration.',
    category: 'Full-Stack',
    tech: ['React', 'Next.js', 'Node.js', 'Stripe', 'AWS S3'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-afrishop.svg',
    demo: 'https afrishop-demo.vercel.app',
    repo: 'https://github.com/mosochife/afrishop',
  },
  {
    id: 3,
    title: 'Fintech Wallet',
    description: 'A secure fintech wallet for cross‑border transactions in African markets, built with end‑to‑end encryption.',
    category: 'Systems',
    tech: ['Go', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS KMS'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-wallet.svg',
    demo: 'https://wallet-demo.streamlit.app',
    repo: 'https://github.com/mosochife/fintech-wallet',
  },
];

// SEO configuration
export const SEO = {
  title: 'mosochife — Developer Portfolio',
  description: 'Portfolio of mosochife, Nigerian full‑stack developer showcasing scalable web and enterprise software projects.',
  canonical: 'https://mosochife.github.io/portfolio/',
};