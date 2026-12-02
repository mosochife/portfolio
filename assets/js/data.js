// assets/js/data.js — Placeholder data for mosochife portfolio
// TODO: Director customize — Replace with actual personal data

// Personal info
export const PERSON = {
  name: 'mosochife',
  tagline: 'Full‑Stack Developer & Systems Enthusiast',
  role: 'Software Developer',
  location: 'San Francisco, CA',
  email: 'mosochife@example.com',
  linkedin: 'https://linkedin.com/in/mosochife',
  github: 'https://github.com/mosochife',
};

// Social links (label → URL)
export const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/mosochife', icon: 'github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/mosochife', icon: 'linkedin' },
  { label: 'Twitter', url: 'https://x.com/mosochife', icon: 'twitter' },
];

// Core tech stack categories with icons/colors
export const TECH_STACK = [
  { name: 'JavaScript', category: 'frontend', level: 'Expert' },
  { name: 'TypeScript', category: 'frontend', level: 'Expert' },
  { name: 'Python', category: 'backend', level: 'Intermediate' },
  { name: 'React', category: 'frontend', level: 'Expert' },
  { name: 'Node.js', category: 'backend', level: 'Intermediate' },
  { name: 'Docker', category: 'devops', level: 'Intermediate' },
  { name: 'Kubernetes', category: 'devops', level: 'Beginner' },
  { name: 'AWS', category: 'cloud', level: 'Beginner' },
];

// Featured projects with category filters
export const PROJECTS = [
  {
    id: 1,
    title: 'TaskFlow',
    description: 'A collaborative task‑management web app with real‑time sync.',
    category: 'Full-Stack',
    tech: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    image: 'https://via.placeholder.com/400x250/1f2937/ffffff?text=TaskFlow',
    demo: 'https://taskflow-demo.example.com',
    repo: 'https://github.com/mosochife/taskflow',
  },
  {
    id: 2,
    title: 'CacheHub',
    description: 'Distributed caching layer built with Redis and Go for high‑throughput requests.',
    category: 'Systems',
    tech: ['Go', 'Redis', 'Docker', 'Kubernetes'],
    image: 'https://via.placeholder.com/400x250/1f2937/ffffff?text=CacheHub',
    demo: 'https://cachehub-demo.example.com',
    repo: 'https://github.com/mosochife/cachehub',
  },
  {
    id: 3,
    title: 'VueAdmin',
    description: 'Admin dashboard template with charts, forms, and role‑based access control.',
    category: 'Frontend',
    tech: ['Vue 3', 'Pinia', 'Tailwind CSS', 'Vite'],
    image: 'https://via.placeholder.com/400x250/1f2937/ffffff?text=VueAdmin',
    demo: 'https://vueadmin-demo.example.com',
    repo: 'https://github.com/mosochife/vueadmin',
  },
];

// SEO configuration (populated by content-engineer, but data.js provides structure)
export const SEO = {
  title: 'mosochife — Developer Portfolio',
  description: 'Portfolio of mosochife, full‑stack developer showcasing projects, skills, and experience.',
  canonical: 'https://mosochife.github.io/portfolio/',
};