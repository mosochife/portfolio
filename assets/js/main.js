// assets/js/main.js — Modular UI renderer for mosochife portfolio
// Imports data from assets/js/data.js and renders all sections

import { PERSON, SOCIALS, TECH_STACK, PROJECTS, SEO } from './data.js';

/**
 * Render the navigation bar (sticky glassmorphic with mobile drawer).
 */
function renderNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  // Build mobile drawer links
  const navLinks = SOCIALS.map(s => `
    <a href="${s.url}" class="social-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-primary">
      ${s.label}
    </a>
  `).join('');

  // Theme toggle button HTML
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = savedTheme === 'dark' ? true : prefersDark ? true : false;
  const themeBtnClass = isDark ? 'sun' : 'moon'; // for visual reference only

  nav.innerHTML = `
    <nav class="glass-nav sticky top-0 left-0 right-0 z-50" id="main-nav">
      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" class="text-2xl font-bold text-white hover:text-primary transition-colors">
          mosochife
        </a>
        <button id="mobile-menu-btn" class="md:hidden p-2 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <div id="mobile-drawer" class="hidden md:block md:w-64 bg-gray-800 md:block w-64">
          ${navLinks}
        </div>
      </div>
      <!-- Theme toggle button -->
      <button id="theme-toggle" aria-label="Toggle dark/light mode" class="p-2 rounded-md hover:bg-white/10 transition-colors" style="color: ${isWhite() ? '#111827' : '#fafafa'}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <!-- Moon for dark mode -->
          <circle cx="12" cy="12" r="5"></circle>
          <!-- Sun for light mode (hidden when dark) -->
          <line x1="12" y1="1" x2="12" y2="3" stroke-width="2" opacity="${isDark ? 0 : 1}"></line>
          <line x1="12" y1="21" x2="12" y2="23" stroke-width="2" opacity="${isDark ? 0 : 1}"></line>
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke-width="2" opacity="${isDark ? 0 : 1}"></line>
          <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" stroke-width="2" opacity="${isDark ? 0 : 1}"></line>
        </svg>
      </button>
    </nav>
  `;
}

/**
 * Helper: check if the current text color would be legible against the background.
 * Simplified: returns true if we should use dark text on light bg.
 */
function isWhite() {
  // If prefers-color-scheme is dark, we're in dark mode → text should be light → return false
  return !window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Render the Hero section with animated subtitle, availability badge, and CTAs.
 */
function renderHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const ctaPrimary = SOCIALS.find(s => s.label === 'GitHub') ? `
    <a href="${SOCIALS.find(s => s.label === 'GitHub').url}" class="cta-pulse inline-block bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-secondary transition-colors">
      View GitHub
    </a>
  ` : '';

  const ctaSecondary = `
    <a href="#contact" class="inline-block bg-gray-200 text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-gray-300 transition-colors">
      Get in Touch
    </a>
  `;

  hero.innerHTML = `
    <section id="home" class="min-h-screen bg-gray-950 text-white relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">
        <div class="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full mb-6">
          Available Hire
        </div>
        <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          Hello, I'm <span class="text-primary">${PERSON.name}</span>
        </h1>
        <p class="text-lg md:text-xl max-w-2xl hero-subtitle mb-8">
          ${PERSON.tagline}
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          ${ctaPrimary}
          <a href="assets/docs/Ochife_Moses_Internship_CV.pdf" download="Ochife_Moses_Internship_CV.pdf" class="inline-block bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-secondary transition-colors dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700">
            Download CV
          </a>
          ${ctaSecondary}
        </div>
      </div>
      <!-- Scroll-down arrow -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 15l-6-6l6-6"/>
        </svg>
      </div>
    </section>
  `;
}

/**
 * Render the About & Core Tech Stack grid.
 */
function renderAbout() {
  const about = document.getElementById('about');
  if (!about) return;

  const techGrid = TECH_STACK.map(tech => `
    <div class="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 flex items-start gap-3 transition-all hover:bg-gray-800/80">
      <span class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style="background: ${tech.category === 'frontend' ? '#3b82f6' : tech.category === 'backend' ? '#10b981' : '#8b5cf6'}">
        ${tech.name.slice(0,2).toUpperCase()}
      </span>
      <div>
        <p class="font-medium">${tech.name}</p>
        <p class="text-sm text-gray-400">${tech.level}</p>
      </div>
    </div>
  `).join('');

  about.innerHTML = `
    <section id="about" class="py-24 bg-gray-950 text-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article>
            <h2 class="text-3xl font-bold mb-6">About ${PERSON.name}</h2>
            <p>
              ${PERSON.role}. Based in ${PERSON.location}. Passed with building scalable web applications and distributed systems.
            </p>
          </article>
          <aside>
            <h3 class="text-2xl font-bold mb-4">Core Tech Stack</h3>
            <div>
              ${techGrid}
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

/**
 * Render the Featured Projects showcase with category filter pills.
 */
function renderProjects() {
  const projects = document.getElementById('projects');
  if (!projects) return;

  // Get unique categories
  const categories = [...new Set(PROJECTS.map(p => p.category))];
  const filterPills = categories.map(cat => `
    <button data-filter="${cat}" class="filter-pill px-4 py-2 rounded-full text-sm font-medium border border-gray-600 text-gray-300 hover:border-primary hover:text-primary transition-colors mr-2 mb-2 ${categories[0] === cat ? 'border-primary text-primary' : ''}">
      ${cat}
    </button>
  `).join('');

  const projectCards = PROJECTS.map(project => `
    <div class="project-card bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden p-6 md:p-8 transition-all" style="border: 1px solid rgba(255,255,255,0.05)">
      <header class="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
        <h3 class="text-xl font-bold mb-2 md:mb-0">${project.title}</h3>
        <span class="text-sm text-gray-400 ${project.category}">${project.category}</span>
      </header>
      <img src="${project.image}" alt="${project.title}" class="h-48 md:h-64 w-full md:w-auto object-cover rounded mb-4 md:mb-0">
      <p class="text-gray-300 mb-4 line-clamp-3">${project.description}</p>
      <div class="flex gap-2">
        ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener" class="flex-1 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-secondary transition-colors">Live Demo</a>` : ''}
        ${project.repo ? `<a href="${project.repo}" target="_blank" rel="noopener" class="bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-600 transition-colors">GitHub</a>` : ''}
      </div>
    </div>
  `).join('');

  projects.innerHTML = `
    <section id="projects" class="py-24 bg-gray-950 text-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="mb-12">
          <h2 class="text-3xl font-bold mb-6">Featured Projects</h2>
          <div class="flex flex-wrap ${filterPills}" id="filter-pills">
            ${filterPills}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="project-cards">
          ${projectCards}
        </div>
      </div>
    </section>
  `;

  // Initialize filter pill behavior
  initProjectFilters();
}

/** Project category filter logic */
function initProjectFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.project-card');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Remove active state from all pills
      pills.forEach(p => p.classList.remove('border-primary', 'text-primary'));
      pills.forEach(p => p.classList.add('border-gray-600', 'text-gray-300'));

      // Add active state to clicked pill
      pill.classList.remove('border-gray-600', 'text-gray-300');
      pill.classList.add('border-primary', 'text-primary');

      const filter = pill.dataset.filter;

      // Show/hide cards
      cards.forEach(card => {
        if (filter === 'All' || card.classList.contains(filter)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Render the Contact section with email copy and direct links.
 */
function renderContact() {
  const contact = document.getElementById('contact');
  if (!contact) return;

  const emailCopyBtn = `
    <button id="email-copy-btn" class="mt-2 inline-block bg-gray-700 text-white px-4 py-2 rounded-full text-sm font-medium">
      Copy Email
    </button>
  `;

  contact.innerHTML = `
    <section id="contact" class="py-24 bg-gray-950 text-white">
      <div class="max-w-2xl mx-auto px-6 text-center">
        <h2 class="text-3xl font-bold mb-6">Get in Touch</h2>
        <p class="text-lg mb-8">Drop me a line or find me on socials.</p>

        <div class="flex justify-center space-x-6">
          ${SOCIALS.map(s => `
            <a href="${s.url}" target="_blank" rel="noopener" class="text-gray-300 hover:text-primary transition-colors">
              ${s.label}
            </a>
          `).join('')}
        </div>

        <div class="mt-8 flex justify-center">
          <p class="text-gray-400 mb-2">Email: <span class="font-medium" id="email-display">${PERSON.email}</span></p>
          ${emailCopyBtn}
          <a href="assets/docs/Ochife_Moses_Internship_CV.pdf" download="Ochife_Moses_Internship_CV.pdf" class="inline-block bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-secondary transition-colors dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 mt-2">Download CV</a>
        </div>
      </div>
    </section>
  `;

  // Handle email copy
  document.getElementById('email-copy-btn')?.addEventListener('click', () => {
    navigator.clipboard.writeText(PERSON.email).then(() => {
      // Visual feedback
      const btn = document.getElementById('email-copy-btn');
      const originalText = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = originalText; }, 2000);
    });
  });
}

/**
 * Initialize the page: render all sections and set up theme toggle.
 */
export function init() {
  // Set document title & SEO meta (handled separately by index.html head)
  renderNav();
  renderHero();
  renderAbout();
  renderProjects();
  renderContact();

  // Theme toggle — toggles data-theme attribute (Tailwind CDN supported values: "dark", "light")
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    // Set initial theme from localStorage or system preference
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const html = document.documentElement;
    if (saved) { html.setAttribute('data-theme', saved); }
    else { html.setAttribute('data-theme', prefersDark ? 'dark' : 'light'); }

    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
}