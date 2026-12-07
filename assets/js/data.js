// assets/js/data.js — Portfolio data for Ochife Moses (mosochife)
// Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder
// Based in Otukpo, Nigeria | Building tools that solve real problems | Available for hire

// Personal info
export const PERSON = {
  name: 'Ochife Moses',
  tagline: 'Building tools that solve real problems',
  role: 'Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder',
  location: 'Otukpo, Nigeria',
  email: 'ochifemoses1988@gmail.com',
  github: 'https://github.com/mosochife',
  availability: 'Available for hire',
  cvUrl: 'assets/docs/Ochife_Moses_Internship_CV.pdf',
};

// Professional social / public links
export const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/mosochife', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ochife-moses', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:ochifemoses1988@gmail.com', icon: 'email' },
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

// Idoma FlashApp semantic search and AI-powered language tutor
export const IDOMA_TUTOR = {
  title: 'Idoma FlashApp — Semantic Search & AI Tutor',
  description:
    'Interactive semantic vector search and grounded RAG (Retrieval-Augmented Generation) language tutor for the Idoma language, featuring homograph disambiguation and offline-capable vector search.',
  category: 'AI & Language Preservation',
  tech: [
    'Python',
    'Flask',
    'sentence-transformers',
    'faiss',
    'chromadb',
    'NumPy',
    'scikit-learn',
    'TF-IDF n-gram fallback',
    'React',
    'Tailwind CSS',
  ],
  image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-idoma-flashapp.svg',
  demo: 'https://idoma-flashapp.vercel.app',
  repo: 'https://github.com/mosochife/idoma-flashapp',
};

// Featured projects — curated for Ochife Moses's civic-tech, language preservation, health-tech, and voice-AI practice
export const PROJECTS = [
  {
    id: 1,
    title: 'Community Issue Reporter',
    description: 'Civic reporting web application empowering local residents to log, track, and resolve neighborhood infrastructure and public service issues in real time, built with Python Flask, PostgreSQL, and Tailwind CSS.',
    category: 'Full-Stack',
    tech: ['Python', 'Flask', 'PostgreSQL', 'Tailwind CSS', 'HTML5', 'JavaScript'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-community-issue-reporter.svg',
    demo: 'https://community-issue-reporter.vercel.app',
    repo: 'https://github.com/mosochife/community-issue-reporter',
  },
  {
    id: 2,
    title: 'Community SecurityGuard',
    description: 'Neighborhood safety and rapid alert coordination tool designed to strengthen local vigilance, emergency communication, and community response, built with Python Django, Socket.io, and Tailwind CSS.',
    category: 'Full-Stack',
    tech: ['Python', 'Django', 'Socket.io', 'Tailwind CSS', 'HTML5', 'JavaScript'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-community-securityguard.svg',
    demo: 'https://community-securityguard.vercel.app',
    repo: 'https://github.com/mosochife/community-securityguard',
  },
  {
    id: 3,
    title: 'Idoma FlashApp',
    description: 'Interactive language-learning flashcard application preserving and teaching the Idoma language with spaced-repetition study cards and pronunciation support, built with Python, React, and Web Speech API.',
    category: 'Frontend',
    tech: ['Python', 'React', 'Web Speech API', 'TensorFlow.js', 'Tailwind CSS'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-idoma-flashapp.svg',
    demo: 'https://idoma-flashapp.vercel.app',
    repo: 'https://github.com/mosochife/idoma-flashapp',
  },
  {
    id: 4,
    title: 'Salutia',
    description: 'Multi-tenant greeting and announcement platform built for Nigerian schools and hotels to send AI-drafted seasonal greetings and notices via Email and DND-compliant SMS, featuring consent tracking, +234 CSV contact imports, and 160-character GSM-7 SMS guardrails.',
    category: 'Full-Stack',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'Tailwind CSS', 'Brevo & Termii APIs', 'Pytest'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main-project-salutia.svg',
    demo: 'https://salutia.vercel.app',
    repo: 'https://github.com/mosochife/Salutia',
  },
  {
    id: 5,
    title: 'Scientific Voice Calculator',
    description: 'Hands-free scientific calculator powered by speech recognition and mathematical expression parsing for rapid voice-driven calculations, built with Python, Web Speech API, and TensorFlow.js.',
    category: 'Frontend',
    tech: ['Python', 'Web Speech API', 'TensorFlow.js', 'React', 'Tailwind CSS'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main-project-voice-calc.svg',
    demo: 'https://voice-calculator.vercel.app',
    repo: 'https://github.com/mosochife/scientific-voice-calculator',
  },
  {
    id: 6,
    title: 'Agentic Developer Portfolio & OpenCode Swarm',
    description: 'Multi-agent orchestrated portfolio engineered with OpenCode v2 concurrent sub-agents (architect, ui-builder, content-engineer, qa-reviewer), modular ES6+ JS, and Tailwind CSS. Demonstrates agentic development workflows and clean modular separation of concerns.',
    category: 'Full-Stack',
    tech: ['OpenCode v2', 'Tailwind CSS', 'ES6+', 'Modular JS', 'IntersectionObserver', 'Python'],
    image: 'https://cdn.jsdelivr.net/gh/mosochife/portfolio-assets@main/project-agentic-portfolio.svg',
    demo: 'https://mosochife.github.io/portfolio/',
    repo: 'https://github.com/mosochife/portfolio',
  },
];

// SEO configuration
export const SEO = {
  title: 'Ochife Moses — Developer Portfolio',
  description: 'Portfolio of Ochife Moses, Python Developer | Aspiring AI Engineer | Full-Stack & Frontend Builder based in Otukpo, Nigeria showcasing full-stack web architecture and AI-orchestrated workflows.',
  canonical: 'https://mosochife.github.io/portfolio/',
};