/**
 * ============================================================================
 * PORTFOLIO 3D - PROJECTS MODULE (projects.js)
 * Clean, Beginner-Readable Vanilla JavaScript (ES6+ Module)
 * Single Source of Truth for all 19 Portfolio Entries (GitHub + Archive).
 * Handles: Dynamic Rendering (Top 4 on Home, All 19 on Projects),
 * Category Filtering, Accessible Detail Modal, and 3D Tilt Initialization.
 * ============================================================================
 */

import { initTiltCards } from './tilt.js';

const HOME_FEATURED_COUNT = 4;

export const PROJECTS_DATA = [
  // --------------------------------------------------------------------------
  // TOP 4 FEATURED PROJECTS
  // --------------------------------------------------------------------------
  {
    id: 'forge',
    title: 'Forge - Autonomous AI Coding Agent',
    featured: true,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'Autonomous coding agent that plans, edits, and tests public GitHub repositories inside network-isolated Docker containers with multi-LLM failover.',
    details: [
      'Executes a plan-act-observe-reflect coding loop on public GitHub repositories inside ephemeral, network-isolated Docker containers (--network none, 512MB RAM / 1 CPU).',
      'Routes LLM calls across Claude 3.5 Sonnet (primary) and Google Gemini Flash (fallback) with secret redaction and resumable SSE streaming via Last-Event-ID.',
      'Persists run history, step logs, and audit trails in Supabase Postgres with two-token JWT/HttpOnly refresh authentication and gated PR creation.'
    ],
    tech: ['Python', 'FastAPI', 'Next.js 14', 'TypeScript', 'Claude API', 'Gemini API', 'Supabase', 'Docker'],
    image: 'assets/images/projects/forge.svg',
    svgFallback: 'assets/images/projects/forge.svg',
    liveUrl: 'https://forge-phi-navy.vercel.app',
    repoUrl: 'https://github.com/HariomVijayKumbhar/Forge'
  },
  {
    id: 'phishguard',
    title: 'PhishGuard - AI Phishing & Social Engineering Defence',
    featured: true,
    categories: ['cybersecurity', 'ai', 'fullstack'],
    categoryLabels: ['Cybersecurity', 'AI', 'Full Stack'],
    summary: 'Defensive security platform featuring a sanitized email threat sandbox, in-memory QR phishing scanner, training lab, and SOC action workflows.',
    details: [
      'Renders sanitized email HTML in a Safe Email Threat Sandbox with inert link spans and color-coded threat overlays, preventing script execution or external image loads.',
      'Decodes QR codes from email attachments or uploads entirely in memory with jsQR and Jimp, flagging lookalike domains via Levenshtein distance without visiting URLs.',
      'Includes a Spot-the-Phish training lab, IOC/blocklist SOC kit, multi-provider LLM analysis, and Supabase-backed scan history with rate limiting.'
    ],
    tech: ['React', 'Node.js', 'Express.js', 'Supabase', 'Tailwind CSS', 'Multi-LLM'],
    image: 'assets/images/projects/phishguard.svg',
    svgFallback: 'assets/images/projects/phishguard.svg',
    liveUrl: 'https://phish-guard-steel.vercel.app',
    repoUrl: 'https://github.com/HariomVijayKumbhar/PhishGuard'
  },
  {
    id: 'issueiq',
    title: 'IssueIQ - Autonomous GitHub Issue Triage Agent',
    featured: true,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'Autonomous AI agent that investigates GitHub issues, detects duplicates, classifies severity and priority, and drafts context-aware responses.',
    details: [
      'Runs a multi-step tool-calling agent loop (get_issue, list_repo_issues, search_similar_issues) to detect duplicates, classify P0-P3 priority, and draft maintainer responses.',
      'Supports on-demand and batch backlog triage through a Next.js and Recharts dashboard as well as real-time HMAC SHA-256 verified GitHub webhooks.',
      'Persists triage history in SQLite or PostgreSQL via SQLModel, protects routes with X-API-Key auth and slowapi rate limits, and sends P0/P1 Slack alerts.'
    ],
    tech: ['Python', 'FastAPI', 'Next.js 14', 'Claude API', 'SQLModel', 'PostgreSQL', 'Recharts'],
    image: 'assets/images/projects/issueiq.svg',
    svgFallback: 'assets/images/projects/issueiq.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/IssueIQ'
  },
  {
    id: 'pulsedx',
    title: 'PulseDX - 3D Full-Stack Developer Platform',
    featured: true,
    categories: ['fullstack', 'ai'],
    categoryLabels: ['Full Stack', 'AI'],
    summary: 'AI-assisted engineering productivity and task management platform with a 3D React Three Fiber dashboard, Cmd/Ctrl+K palette, and Express API.',
    details: [
      'Combines a Next.js 14 + React Three Fiber 3D dashboard and Cmd/Ctrl+K command palette with a layered Express and TypeScript REST API.',
      'Manages users, projects, and tasks in Supabase PostgreSQL alongside Mongoose support, Zod validation, Helmet, Swagger UI docs, and JWT auth middleware.',
      'Includes an AI sprint task generator (/api/ai/suggest-tasks) powered by OpenAI with a built-in deterministic heuristic fallback.'
    ],
    tech: ['Next.js 14', 'TypeScript', 'Three.js', 'Express.js', 'Supabase', 'MongoDB', 'Tailwind CSS'],
    image: 'assets/images/projects/pulsedx.svg',
    svgFallback: 'assets/images/projects/pulsedx.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/PulseDX'
  },

  // --------------------------------------------------------------------------
  // ADDITIONAL GITHUB REPOSITORIES & PORTFOLIO ENTRIES (5 - 19)
  // --------------------------------------------------------------------------
  {
    id: 'smart-return-navigation',
    title: 'Smart Return Navigation - GPS Route Intelligence',
    featured: false,
    categories: ['mobile-games'],
    categoryLabels: ['Mobile & Games'],
    summary: 'Expo React Native navigation app that records GPS trips, detects return journeys, and compares recorded paths against live route alternatives.',
    details: [
      'Records GPS trips in the background via expo-task-manager and expo-location while filtering stationary duplicates (< 2m) and low-accuracy readings (> 50m).',
      'Detects when a destination matches a prior trip origin and compares the recorded route against live Google Routes API or OSRM multi-route alternatives.',
      'Stores per-user trip history in Cloud Firestore with offline sync, Google Places autocomplete, and Jest unit plus Firestore security rules tests.'
    ],
    tech: ['React Native', 'Expo', 'Firebase', 'Firestore', 'Google Routes API', 'Jest'],
    image: 'assets/images/projects/smart-return-navigation.svg',
    svgFallback: 'assets/images/projects/smart-return-navigation.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/smart-return-navigation'
  },
  {
    id: 'sourcedai',
    title: 'SourcedAI - Source-Grounded RAG Assistant',
    featured: false,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'Document Q&A assistant for PDF and DOCX uploads using local Sentence Transformer embeddings, ChromaDB vector search, and chunk citations.',
    details: [
      'Extracts text from uploaded PDF and DOCX files (up to 10 MB) via pdfplumber and python-docx and splits documents into ~600-token overlapping chunks.',
      'Generates local all-MiniLM-L6-v2 embeddings stored in ChromaDB and retrieves the top-5 chunks for OpenRouter, OpenAI, or Anthropic answer synthesis.',
      'Grounds responses strictly in retrieved context with source chunk references, filename traversal sanitization, and slowapi rate limiting.'
    ],
    tech: ['Python', 'FastAPI', 'Next.js 15', 'ChromaDB', 'Sentence Transformers', 'Tailwind CSS'],
    image: 'assets/images/projects/sourceai.svg',
    svgFallback: 'assets/images/projects/sourceai.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/SourcedAI'
  },
  {
    id: 'quickmind',
    title: 'QuickMind - AI Productivity Assistant',
    featured: false,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'Full-stack AI productivity web app for text summarization, Q&A, content generation, and PDF/DOCX document analysis via OpenRouter.',
    details: [
      'Provides text summarization, Q&A, content generation, and PDF/DOCX/OCR document analysis (pdfplumber, python-docx, pytesseract) through FastAPI and React.',
      'Routes LLM requests through OpenRouter with environment-configurable model switching and IP rate limiting (20 req/min general, 5 req/min auth).',
      'Supports email/password JWT authentication and Google OAuth backed by SQLAlchemy with SQLite locally and PostgreSQL in production.'
    ],
    tech: ['Python', 'FastAPI', 'React', 'OpenRouter', 'PostgreSQL', 'SQLAlchemy', 'JWT'],
    image: 'assets/images/projects/quickmind.svg',
    svgFallback: 'assets/images/projects/quickmind.svg',
    liveUrl: 'https://quick-mind-sigma.vercel.app',
    repoUrl: 'https://github.com/HariomVijayKumbhar/QuickMind'
  },
  {
    id: 'biasscope',
    title: 'BiasScope - AI Bias Auditing Platform',
    featured: false,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'No-code platform for auditing dataset bias with AIF360 fairness metrics, Recharts visualizations, AI recommendations, and PDF report export.',
    details: [
      'Audits uploaded CSV datasets for statistical bias and demographic disparity using pandas, scikit-learn, SciPy, and IBM AIF360.',
      'Visualizes fairness metrics in a React 19 + Recharts + Tailwind dashboard with interactive AI chat recommendations via Gemini and Groq.',
      'Generates downloadable PDF fairness audit reports server-side using ReportLab.'
    ],
    tech: ['Python', 'FastAPI', 'React 19', 'AIF360', 'scikit-learn', 'Recharts', 'Tailwind CSS'],
    image: 'assets/images/projects/biasscope.svg',
    svgFallback: 'assets/images/projects/biasscope.svg',
    liveUrl: 'https://bias-scope-two.vercel.app',
    repoUrl: 'https://github.com/HariomVijayKumbhar/BiasScope'
  },
  {
    id: 'data-clean-env',
    title: 'Data Cleaning AI Environment (OpenEnv)',
    featured: false,
    categories: ['ai'],
    categoryLabels: ['AI'],
    summary: 'Gymnasium OpenEnv reinforcement-learning environment and FastAPI + React dashboard for dataset quality scoring and step-by-step cleaning.',
    details: [
      'Implements a Gymnasium-compatible OpenEnv RL environment across three task tiers (basic type fixing, missing/duplicate handling, complex transforms) with six cleaning actions.',
      'Exposes FastAPI endpoints (/api/reset, /api/step, /api/analyze, /api/clean-and-explain) for step reward tracking and 0.0-1.0 dataset quality scoring.',
      'Pairs a React analysis and RL inspection UI with API test scripts and a single-container Docker setup.'
    ],
    tech: ['Python', 'FastAPI', 'Gymnasium', 'React', 'Pandas', 'Docker'],
    image: 'assets/images/projects/data-clean-env.svg',
    svgFallback: 'assets/images/projects/data-clean-env.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/data-clean-env'
  },
  {
    id: 'hackthevibe',
    title: 'Campus Guardian (HackTheVibe) - Campus Safety App',
    featured: false,
    categories: ['fullstack', 'cybersecurity'],
    categoryLabels: ['Full Stack', 'Cybersecurity'],
    summary: 'Hackathon-built campus safety platform for anonymous incident reporting, cyber-awareness modules, and admin complaint triage.',
    details: [
      'Built for a hackathon to enable anonymous campus incident and ragging reporting with real-time complaint status updates.',
      'Includes interactive cyber-awareness learning modules with progress tracking and quick-access emergency helpline resources.',
      'Provides a Supabase-backed admin dashboard (ComplaintManager, StatsCards) using React, TypeScript, React Query, Zod, and Vitest.'
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Framer Motion', 'Vitest'],
    image: 'assets/images/projects/hackthevibe.svg',
    svgFallback: 'assets/images/projects/hackthevibe.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/hackthevibe'
  },
  {
    id: 'focusbuddy',
    title: 'FocusBuddy - Focus & Productivity Web App',
    featured: false,
    categories: ['fullstack'],
    categoryLabels: ['Full Stack'],
    summary: 'React, TypeScript, and Vite productivity application built with shadcn/ui components, Recharts visualizations, and Supabase integration.',
    details: [
      'Built with React 18, TypeScript, Vite, Tailwind CSS, and Radix/shadcn/ui primitives for structured focus and productivity workflows.',
      'Integrates Supabase client services, TanStack React Query, React Hook Form + Zod validation, and Recharts analytics.',
      'Includes Framer Motion animations, a cmdk command menu, and dark/light theme support via next-themes.'
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Recharts'],
    image: 'assets/images/projects/focusbuddy.svg',
    svgFallback: 'assets/images/projects/focusbuddy.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/focusbuddy'
  },
  {
    id: 'antygravity',
    title: 'AntyGravity - Predictive Bug Intelligence',
    featured: false,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'AI codebase analysis tool that evaluates repository risk with a Gravity Score and explains risky code via an interactive diagnostic chatbot.',
    details: [
      'Analyzes repository URLs via a FastAPI and Anthropic backend to grade file-level and project-wide regression risk as a Gravity Score.',
      'Provides an interactive diagnostic AI chatbot explaining why flagged code sections are risky.',
      'Pairs a dark-themed React frontend with root Vercel serverless configuration (vercel.json) and API routing.'
    ],
    tech: ['Python', 'FastAPI', 'Anthropic API', 'React', 'Vercel'],
    image: 'assets/images/projects/antygravity.svg',
    svgFallback: 'assets/images/projects/antygravity.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/ai-bug-for-github-hackthon'
  },
  {
    id: 'antygravity-early',
    title: 'AntyGravity (Early Version) - Hackathon Snapshot',
    featured: false,
    categories: ['ai'],
    categoryLabels: ['AI'],
    summary: 'Early hackathon repository snapshot of AntyGravity prior to adding Vercel serverless api/ routing and root dependency manifests.',
    details: [
      'Earlier hackathon snapshot of the AntyGravity predictive bug intelligence prototype.',
      'Contains the initial FastAPI backend and React frontend modules for repository risk grading and AI chat explanations.',
      'Superseded by ai-bug-for-github-hackthon with root requirements.txt and deployment configuration.'
    ],
    tech: ['Python', 'FastAPI', 'React', 'JavaScript'],
    image: 'assets/images/projects/antygravity-early.svg',
    svgFallback: 'assets/images/projects/antygravity-early.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/ai-bug-github-hackthon'
  },
  {
    id: 'astro-survivor',
    title: 'Astro Survivor - 2D Mobile Arcade Game',
    featured: false,
    categories: ['mobile-games'],
    categoryLabels: ['Mobile & Games'],
    summary: '2D mobile space shooter built with React Native, Expo SDK 57, and react-native-svg featuring difficulty modes and local high scores.',
    details: [
      'Runs a fixed-tick 2D arcade loop in React Native and Expo with custom vector spaceship, asteroid, and laser graphics built using react-native-svg.',
      'Features touch-and-hold left/right steering zones, fire controls, and Easy/Medium/Hard difficulty presets adjusting asteroid speed and density.',
      'Persists high scores locally on device via expo-secure-store and AsyncStorage.'
    ],
    tech: ['React Native', 'Expo SDK 57', 'react-native-svg', 'Expo SecureStore', 'JavaScript'],
    image: 'assets/images/projects/astro-survivor.svg',
    svgFallback: 'assets/images/projects/astro-survivor.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/Astro-Survivor'
  },
  {
    id: 'rit',
    title: 'VSpireInnovations Starter Demo (Early Version)',
    featured: false,
    categories: ['fullstack', 'other'],
    categoryLabels: ['Starter Demo', 'Full Stack'],
    summary: 'Early FastAPI + static HTML starter project with company/health API endpoints, a Docker container, and a GitHub Actions CI/CD workflow.',
    details: [
      'Minimal FastAPI and single-page HTML starter project serving /api/company info and /api/health status endpoints.',
      'Containerized with a Python 3.10-slim Dockerfile exposing Uvicorn on port 8000 with pytest and httpx test dependencies.',
      'Includes a GitHub Actions CI/CD workflow (.github/workflows/deploy.yaml) for running pytest, pushing to Docker Hub, and EC2 deployment.'
    ],
    tech: ['Python', 'FastAPI', 'HTML / CSS', 'Docker', 'GitHub Actions', 'Pytest'],
    image: 'assets/images/projects/rit.svg',
    svgFallback: 'assets/images/projects/rit.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/rit'
  },
  {
    id: 'one-for-all',
    title: 'One-For-All (Fork) - Study Resources',
    featured: false,
    categories: ['other'],
    categoryLabels: ['Fork', 'Other'],
    summary: 'Public GitHub fork of subahanpathan/One-For-All hosting static HTML study materials and past-question pages for Class 10 subjects.',
    details: [
      'Public fork of subahanpathan/One-For-All kept on GitHub without claiming original authorship.',
      'Static multi-page HTML site hosting Class 10 chapter notes and past-question pages across Mathematics, Science, History, and Geography.',
      'Organized as standalone HTML documents and image assets with no backend or build pipeline.'
    ],
    tech: ['HTML', 'Static Web'],
    image: 'assets/images/projects/one-for-all.svg',
    svgFallback: 'assets/images/projects/one-for-all.svg',
    liveUrl: null,
    repoUrl: 'https://github.com/HariomVijayKumbhar/One-For-All'
  },
  {
    id: 'campusmind',
    title: 'CampusMind - AI College Assistant (Private Build)',
    featured: false,
    categories: ['ai', 'fullstack'],
    categoryLabels: ['AI', 'Full Stack'],
    summary: 'Document-based RAG college assistant listed on the GitHub profile README; source repository is private so external link buttons are hidden.',
    details: [
      'Document-based RAG assistant listed on the GitHub profile README for answering college questions on admissions, courses, fees, exams, and hostels.',
      'Designed around institutional PDF ingestion, local embeddings, and pgvector semantic retrieval with source-grounded responses.',
      'Source repository is not publicly accessible on GitHub, so repository and live demo buttons are hidden.'
    ],
    tech: ['Next.js', 'Express.js', 'Supabase', 'pgvector', 'OpenRouter'],
    image: 'assets/images/projects/campusmind.svg',
    svgFallback: 'assets/images/projects/campusmind.svg',
    liveUrl: null,
    repoUrl: null
  },
  {
    id: 'text-summarizer',
    title: 'Text Summarizer - AI API (Private Build)',
    featured: false,
    categories: ['ai'],
    categoryLabels: ['AI'],
    summary: 'Containerized Gemini summarization API listed on the GitHub profile README; source repository is private so external links are hidden.',
    details: [
      'Modular summarization API referenced on the GitHub profile README offering concise, detailed, and bullet-point output modes with tone control.',
      'Built with FastAPI, Google ADK, and Gemini with keyword extraction, caching, and API-key rotation support.',
      'Containerized with Docker for Google Cloud Run; source repository is currently private so repository links are hidden.'
    ],
    tech: ['Python', 'FastAPI', 'Google ADK', 'Gemini', 'Docker', 'Cloud Run'],
    image: 'assets/images/projects/text-summarizer.svg',
    svgFallback: 'assets/images/projects/text-summarizer.svg',
    liveUrl: null,
    repoUrl: null
  },
  {
    id: 'maharaja-travels',
    title: 'Maharaja Travels Agency (Archive Build)',
    featured: false,
    categories: ['fullstack'],
    categoryLabels: ['Full Stack'],
    summary: 'Responsive travel booking web application from the portfolio archive; no public GitHub repo or live demo is published.',
    details: [
      'Responsive travel agency web application from the original portfolio archive with itinerary browsing and customer booking flows.',
      'Designed with Bootstrap frontend views paired with Express.js and Supabase authentication/reservation handling.',
      'No public GitHub repository or live deployment is currently published, so external link buttons are hidden.'
    ],
    tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Node.js', 'Express.js', 'Supabase'],
    image: 'assets/images/projects/maharaja-travels.svg',
    svgFallback: 'assets/images/projects/maharaja-travels.svg',
    liveUrl: null,
    repoUrl: null
  }
];

// Inline SVG data URI used as a zero-network fallback if an SVG asset fails to load.
const FALLBACK_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect width='800' height='450' fill='%230f172a'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui,sans-serif' font-size='22' fill='%2364748b'%3EProject Preview%3C/text%3E%3C/svg%3E";

/**
 * Checks whether a project link URL is a real, non-placeholder destination.
 */
function hasValidUrl(url) {
  return Boolean(url && url !== '#');
}

/**
 * Creates HTML string for a single project card
 */
function createProjectCardHTML(project, lazyLoad = false) {
  const badgesHTML = project.categoryLabels
    .map((cat) => `<span class="badge badge--cyber">${cat}</span>`)
    .join('');

  const techHTML = project.tech
    .map((t) => `<span class="skill-tag">${t}</span>`)
    .join('');

  const hasLive = hasValidUrl(project.liveUrl);
  const hasRepo = hasValidUrl(project.repoUrl);

  const liveBtnHTML = hasLive
    ? `<a href="${project.liveUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary"
          style="flex: 1;"
          aria-label="Launch live demo for ${project.title}">
         <span>Live Demo</span>
         <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
       </a>`
    : '';

  const repoBtnHTML = hasRepo
    ? `<a href="${project.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--secondary"
          aria-label="View source code on GitHub for ${project.title}">
         <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
       </a>`
    : '';

  const detailsBtnClass = hasLive ? 'btn btn--ghost btn--details' : 'btn btn--secondary btn--details';
  const detailsBtnStyle = hasLive ? '' : 'style="flex: 1;"';
  const detailsBtnLabel = hasLive ? '' : '<span>Preview &amp; Details</span>';

  return `
    <article class="project-card reveal-on-scroll is-revealed" 
             data-id="${project.id}" 
             data-category="${project.categories.join(' ')}" 
             data-featured="${project.featured}">
      <div class="project-card__inner">
        <div class="project-card__image-wrap">
          <img src="${project.image}" 
               onerror="if(!this.dataset.svgTried){this.dataset.svgTried='1';this.src='${project.svgFallback}';}else{this.onerror=null;this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27800%27 height=%27450%27%3E%3Crect width=%27800%27 height=%27450%27 fill=%27%230f172a%27/%3E%3Ctext x=%2750%25%27 y=%2750%25%27 dominant-baseline=%27middle%27 text-anchor='middle' font-family=%27system-ui%27 font-size=%2722%27 fill=%27%2364748b%27%3EProject Preview%3C/text%3E%3C/svg%3E';}" 
               alt="UI preview of ${project.title}" 
               class="project-card__image" 
               width="800" 
               height="450">
        </div>
        <div class="project-card__content">
          <div class="project-card__badges" aria-label="Project categories">
            ${badgesHTML}
          </div>
          <h2 class="project-card__title">${project.title}</h2>
          <p class="project-card__description">${project.summary}</p>
          <div class="project-card__tags">
            ${techHTML}
          </div>
          <div class="project-card__footer">
            ${liveBtnHTML}
            ${repoBtnHTML}
            <button type="button" 
                    class="${detailsBtnClass}"
                    ${detailsBtnStyle}
                    data-modal-target="${project.id}" 
                    aria-label="View architectural details for ${project.title}">
              ${detailsBtnLabel}
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

/**
 * Initializes Modal System
 */
function initProjectModal() {
  const modalBackdrop = document.getElementById('project-detail-modal');
  if (!modalBackdrop) return;

  const modalDialog = modalBackdrop.querySelector('.project-modal');
  const modalTitle = modalBackdrop.querySelector('.project-modal__title');
  const modalBadges = modalBackdrop.querySelector('.project-modal__badges');
  const modalImage = modalBackdrop.querySelector('.project-modal__image');
  const modalBullets = modalBackdrop.querySelector('.project-modal__bullets');
  const modalTech = modalBackdrop.querySelector('.project-modal__tech');
  const modalActions = modalBackdrop.querySelector('.project-modal__actions');
  const modalLive = modalBackdrop.querySelector('.project-modal__btn-live');
  const modalRepo = modalBackdrop.querySelector('.project-modal__btn-repo');
  const modalClose = modalBackdrop.querySelector('.project-modal__close');

  let lastActiveElement = null;

  function openModal(projectId) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    lastActiveElement = document.activeElement;

    if (modalTitle) modalTitle.textContent = project.title;
    if (modalBadges) {
      modalBadges.innerHTML = project.categoryLabels
        .map((cat) => `<span class="badge badge--cyber">${cat}</span>`)
        .join('');
    }
    if (modalImage) {
      modalImage.onerror = null;
      delete modalImage.dataset.svgTried;
      modalImage.src = project.image;
      modalImage.onerror = () => {
        if (modalImage.src !== project.svgFallback && !modalImage.dataset.svgTried) {
          modalImage.dataset.svgTried = '1';
          modalImage.src = project.svgFallback;
        } else {
          modalImage.onerror = null;
          modalImage.src = FALLBACK_DATA_URI;
        }
      };
      modalImage.alt = `Preview of ${project.title}`;
    }
    if (modalBullets) {
      modalBullets.innerHTML = project.details
        .map((bullet) => `<li>${bullet}</li>`)
        .join('');
    }
    if (modalTech) {
      modalTech.innerHTML = project.tech
        .map((t) => `<span class="skill-tag">${t}</span>`)
        .join('');
    }

    const hasLive = hasValidUrl(project.liveUrl);
    const hasRepo = hasValidUrl(project.repoUrl);

    if (modalLive) {
      if (hasLive) {
        modalLive.href = project.liveUrl;
        modalLive.hidden = false;
      } else {
        modalLive.removeAttribute('href');
        modalLive.hidden = true;
      }
    }
    if (modalRepo) {
      if (hasRepo) {
        modalRepo.href = project.repoUrl;
        modalRepo.hidden = false;
      } else {
        modalRepo.removeAttribute('href');
        modalRepo.hidden = true;
      }
    }
    if (modalActions) {
      modalActions.hidden = !(hasLive || hasRepo);
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (modalClose) modalClose.focus();
    }, 50);
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-modal-target]');
    if (detailBtn) {
      e.preventDefault();
      const projectId = detailBtn.getAttribute('data-modal-target');
      openModal(projectId);
      return;
    }

    if (e.target.closest('.project-modal__close') || e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab' && modalDialog) {
      const focusables = Array.from(
        modalDialog.querySelectorAll('a[href]:not([hidden]), button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);

      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/**
 * Initializes Home Featured Grid (Top 4) & Projects Page Grid (All 20 + Filters)
 */
export function initProjects() {
  const gridContainer = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const emptyState = document.getElementById('projects-empty');
  const statusEl = document.getElementById('projects-count-status');

  initProjectModal();

  // Render Best 4 Featured Projects on Homepage
  const homeGrid = document.getElementById('home-featured-grid');
  if (homeGrid) {
    const topFour = PROJECTS_DATA.slice(0, HOME_FEATURED_COUNT);
    homeGrid.innerHTML = topFour.map((p) => createProjectCardHTML(p, false)).join('');
    initTiltCards();
  }

  if (!gridContainer) return;

  const totalCount = PROJECTS_DATA.length;
  if (statusEl) {
    statusEl.textContent = `Showing ${totalCount} of ${totalCount} projects`;
  }

  // Render all 19 entries directly on Projects page (best 4 first, no Show More button)
  gridContainer.innerHTML = PROJECTS_DATA.map((p) =>
    createProjectCardHTML(p, false)
  ).join('');

  initTiltCards();

  // Category Filter Buttons
  if (filterButtons.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        const filterVal = btn.getAttribute('data-filter').toLowerCase();
        const cards = gridContainer.querySelectorAll('.project-card');
        let visibleCount = 0;

        cards.forEach((card) => {
          const categories = (card.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
          const matches = filterVal === 'all' || categories.includes(filterVal);
          card.style.display = matches ? 'flex' : 'none';
          if (matches) visibleCount++;
        });

        if (statusEl) {
          statusEl.textContent = `Showing ${visibleCount} of ${totalCount} projects`;
        }

        if (emptyState) {
          emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }

        initTiltCards();
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProjects);
} else {
  initProjects();
}
