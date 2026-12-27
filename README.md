# 🌟 3D Personal Portfolio & Showcase

> **Live Portfolio**: [https://hariomvijaykumbhar.github.io/portfolio-3d/](https://hariomvijaykumbhar.github.io/portfolio-3d/)  
> **Author**: **Hariom Vijay Kumbhar** &bull; Full Stack Developer | AI Application Developer  
> **Location**: Maharashtra, India  
> **LinkedIn**: [linkedin.com/in/hariom-kumbhar-4421a133b/](https://www.linkedin.com/in/hariom-kumbhar-4421a133b/) &bull; **GitHub**: [github.com/HariomVijayKumbhar](https://github.com/HariomVijayKumbhar) &bull; **Contact**: [contact.html](contact.html)

---

## 📌 Executive Summary

I am a Computer Science undergraduate with hands-on experience building full-stack web applications, AI-powered platforms, and intelligent automation tools. I specialize in developing responsive frontends, robust REST APIs, secure authentication systems, and database-driven solutions. Driven by a passion for solving real-world challenges, I combine software engineering best practices with Generative AI, RAG architectures, and autonomous AI agents.

This repository hosts my **production-ready 3D Personal Portfolio Website** engineered purely with **HTML5, CSS3, vanilla JavaScript (ES6+ modules)**, and **Three.js via official CDN** — strictly requiring **zero frameworks, zero build steps, and zero bundlers**.

---

## 🛠️ Complete Technical Stack

| Category | Technologies &amp; Frameworks |
|---|---|
| **Programming Languages** | JavaScript (ES6+), Python, TypeScript |
| **Frontend Development** | HTML5, CSS3, Bootstrap, React.js, Next.js, Tailwind CSS, React Native, Expo |
| **Backend Engineering** | Node.js, Express.js, FastAPI, REST APIs |
| **Databases &amp; Vector Stores** | PostgreSQL, MongoDB, Supabase, pgvector, Firebase, ChromaDB |
| **AI &amp; Autonomous Agents** | Generative AI, RAG, LLM Integration, AI Agents, Claude API, Gemini API, Groq AI, OpenRouter, Google ADK, Sentence Transformers |
| **Tools &amp; Cloud Deployment** | Git, GitHub, GitHub API &amp; Webhooks, Docker, Google Cloud Run, Vercel, Render |

---

## 🚀 Key Architectural Features

- **Pure Native Web Standards**: Zero npm dependencies beyond Three.js loaded directly via official jsDelivr CDN as an ES module (`three.module.js`).
- **Interactive Three.js 3D Scenes**:
  - **Home Hero**: Floating low-poly geometry (Torus Knot, Icosahedron, Octahedron, Dodecahedron) with metallic/wireframe shaders, particle starfield, and mouse-parallax depth easing.
  - **About Orbit**: Drag-to-rotate 3D skills sphere utilizing high-resolution dynamic Canvas Text Sprites arranged on a Fibonacci geodesic sphere with pointer drag inertia.
  - **Contact Hologram**: Small rotating holographic 3D polyhedral sculpture with interactive mouse-follow rotation.
- **Data-Driven Project Catalog**: All 19 projects and GitHub repositories defined in a single source of truth array in `assets/js/projects.js`, with the top 4 featured projects displayed on Home and first on Projects, instant category filtering across all 19 entries (no "Show More" hiding), and deep-dive architectural preview modals.
- **Accessible Design &amp; Performance**:
  - Dark / Light theme toggle with `localStorage` persistence.
  - Battery-friendly rendering: pauses Three.js render loops when tabs are inactive or off-screen.
  - Full compliance with `prefers-reduced-motion` and WCAG AA color contrast standards.
  - Graceful WebGL fallback to animated cosmic CSS radial gradients when hardware acceleration is disabled.

---

## 📂 Project Structure

```text
portfolio-3d/
├── index.html                  # Home page (3D hero, stats, top 4 featured projects, competencies)
├── about.html                  # About page (bio, education, 3D sphere, full skills matrix, timeline, achievements)
├── projects.html               # Projects showcase (all 19 entries, category filters, detail modal)
├── contact.html                # Contact page (holographic 3D model, direct channels, Formspree-ready form)
├── README.md                   # Project documentation & deployment guide
└── assets/
    ├── css/
    │   └── style.css           # Complete design system tokens, responsive grid, 3D transforms & glassmorphism
    ├── js/
    │   ├── main.js             # Theme toggle, mobile nav, scroll reveal, animated stat counters
    │   ├── hero3d.js           # Three.js hero floating shapes, lighting, and mouse parallax
    │   ├── skills3d.js         # Interactive 3D orbiting skills sphere with dynamic canvas sprites
    │   ├── tilt.js             # CSS 3D tilt-and-glare card micro-interactions
    │   ├── contact3d.js        # Contact page holographic 3D rotating geometry
    │   ├── projects.js         # Single-source project data (19 entries), filtering, & detail modal
    │   └── contact.js          # Real-time regex form validation & Formspree submission handler
    ├── images/
    │   ├── avatar-hk.svg       # HK monogram profile emblem
    │   ├── brand-hk.svg        # HK navbar & footer brand emblem
    │   ├── og-image.png        # 1200x630 Open Graph & Twitter preview banner
    │   ├── favicon.svg         # SVG favicon
    │   └── projects/           # Custom UI preview SVGs for all 19 portfolio entries
    │       ├── antygravity.svg
    │       ├── antygravity-early.svg
    │       ├── astro-survivor.svg
    │       ├── biasscope.svg
    │       ├── campusmind.svg
    │       ├── data-clean-env.svg
    │       ├── focusbuddy.svg
    │       ├── forge.svg
    │       ├── hackthevibe.svg
    │       ├── issueiq.svg
    │       ├── maharaja-travels.svg
    │       ├── one-for-all.svg
    │       ├── phishguard.svg
    │       ├── pulsedx.svg
    │       ├── quickmind.svg
    │       ├── rit.svg
    │       ├── smart-return-navigation.svg
    │       ├── sourceai.svg
    │       └── text-summarizer.svg
    └── models/                 # Reserved for custom GLTF/GLB 3D assets
```

---

## 💻 19 Portfolio Projects &amp; GitHub Repositories

### Top 4 Featured Projects

1. **Forge - Autonomous AI Coding Agent** &bull; [Repo](https://github.com/HariomVijayKumbhar/Forge) &bull; [Live Demo](https://forge-phi-navy.vercel.app)
2. **PhishGuard - AI Phishing &amp; Social Engineering Defence** &bull; [Repo](https://github.com/HariomVijayKumbhar/PhishGuard) &bull; [Live Demo](https://phish-guard-steel.vercel.app)
3. **IssueIQ - Autonomous GitHub Issue Triage Agent** &bull; [Repo](https://github.com/HariomVijayKumbhar/IssueIQ)
4. **PulseDX - 3D Full-Stack Developer Platform** &bull; [Repo](https://github.com/HariomVijayKumbhar/PulseDX)

### Additional Repositories &amp; Portfolio Entries (5 &ndash; 19)

5. **Smart Return Navigation - GPS Route Intelligence** &bull; [Repo](https://github.com/HariomVijayKumbhar/smart-return-navigation)
6. **SourcedAI - Source-Grounded RAG Assistant** &bull; [Repo](https://github.com/HariomVijayKumbhar/SourcedAI)
7. **QuickMind - AI Productivity Assistant** &bull; [Repo](https://github.com/HariomVijayKumbhar/QuickMind) &bull; [Live Demo](https://quick-mind-sigma.vercel.app)
8. **BiasScope - AI Bias Auditing Platform** &bull; [Repo](https://github.com/HariomVijayKumbhar/BiasScope) &bull; [Live Demo](https://bias-scope-two.vercel.app)
9. **Data Cleaning AI Environment (OpenEnv)** &bull; [Repo](https://github.com/HariomVijayKumbhar/data-clean-env)
10. **Campus Guardian (HackTheVibe) - Campus Safety App** &bull; [Repo](https://github.com/HariomVijayKumbhar/hackthevibe)
11. **FocusBuddy - Focus &amp; Productivity Web App** &bull; [Repo](https://github.com/HariomVijayKumbhar/focusbuddy)
12. **AntyGravity - Predictive Bug Intelligence** &bull; [Repo](https://github.com/HariomVijayKumbhar/ai-bug-for-github-hackthon)
13. **AntyGravity (Early Version) - Hackathon Snapshot** &bull; [Repo](https://github.com/HariomVijayKumbhar/ai-bug-github-hackthon)
14. **Astro Survivor - 2D Mobile Arcade Game** &bull; [Repo](https://github.com/HariomVijayKumbhar/Astro-Survivor)
15. **VSpireInnovations Starter Demo (Early Version)** &bull; [Repo](https://github.com/HariomVijayKumbhar/rit)
16. **One-For-All (Fork) - Study Resources** &bull; [Repo](https://github.com/HariomVijayKumbhar/One-For-All) *(fork of `subahanpathan/One-For-All`)*
17. **CampusMind - AI College Assistant (Private Build)** *(private repo; links hidden)*
18. **Text Summarizer - AI API (Private Build)** *(private repo; links hidden)*
19. **Maharaja Travels Agency (Archive Build)** *(archive build; links hidden)*

---

## 🎓 Experience &amp; Education

### Professional Experience
**Full Stack Development / AI Project Internship &bull; Innovation Hacks**
- Developed modern frontend dashboards and secure backend REST APIs.
- Implemented robust user authentication, relational database integration, and AI-powered feature pipelines.
- Spearheaded full-stack application development from architecture design to live production deployment.
- Enforced secure coding practices, API schema validation, and environment-based configuration management.

### Education
**Bachelor of Technology &ndash; Computer Science**  
*Sharad Institute of Technology College of Engineering &bull; 2024 &ndash; 2028*  
Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Operating Systems, Software Engineering, and Artificial Intelligence.

---

## 🏆 Key Highlights &amp; Milestones

- **19 Portfolio Entries &amp; Repositories**: Curates 19 projects and repositories across Autonomous AI Agents, Full Stack Platforms, Cybersecurity Detection, and Mobile Apps.
- **Innovation Hacks Internship**: Real-world software engineering experience developing frontend dashboards, REST APIs, and production AI integrations.
- **Multi-LLM &amp; RAG Architecture**: Hands-on implementation experience integrating Claude API, Gemini API, Groq AI, OpenRouter, and vector search with pgvector and ChromaDB.
- **Autonomous AI Agents**: Proven experience architecting plan-act-observe-reflect workflows, GitHub triage webhooks, and sandboxed Docker execution.

---

## 🏃 Local Development Quickstart

Because this website uses native ES6 JavaScript modules (`import` / `export`), modern browser security policies (CORS) require running it via a local HTTP server rather than opening files directly (`file://`).

### Method 1: Python HTTP Server (Built-in)
```bash
cd "E:\AUSPIFY INTERN\portfolio-3d"
python -m http.server 8000
```
Open your browser at `http://localhost:8000`.

### Method 2: Node.js (npx serve)
```bash
cd "E:\AUSPIFY INTERN\portfolio-3d"
npx serve .
```

### Method 3: VS Code Live Server Extension
Right-click on `index.html` inside VS Code and select **"Open with Live Server"**.

---

## 🎓 Skills Demonstrated (Internship Evaluation Criteria)

### SKILL 1: HTML, CSS &amp; JAVASCRIPT
- **Semantic HTML5**: Hierarchical markup using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` with explicit `alt` text, accessible `aria-*` states, and Open Graph metadata tags.
- **CSS Architecture**: CSS Custom Properties (`:root` tokens for palettes, spacing, and shadows), fluid typography via `clamp()`, Flexbox/Grid layouts, glassmorphism (`backdrop-filter: blur(14px)`), and CSS 3D transforms (`perspective`, `transform-style: preserve-3d`).
- **Vanilla JavaScript (ES6+ Modules)**: Modular code structure (`main.js`, `hero3d.js`, `skills3d.js`, `tilt.js`, `projects.js`, `contact.js`), real-time regex form validation, async `fetch` API, and event delegation.
- **Three.js WebGL Integration**:
  - Hero low-poly geometric meshes with ACESFilmicToneMapping and directional/point lights.
  - Camera parallax with linear interpolation (`lerp`) smoothing.
  - Scroll-driven camera positioning.
  - 3D skills sphere utilizing high-resolution dynamic Canvas Text Sprites arranged on a Fibonacci geodesic sphere with pointer drag inertia.
  - WebGL fallback: Automatically displays a cosmic CSS radial mesh gradient if WebGL is unavailable.

### SKILL 2: RESPONSIVE WEB DESIGN
- **Mobile-First Breakpoints**: Min-width media queries at `480px`, `768px`, `1024px`, and `1440px`.
- **Zero Horizontal Overflow**: Fluid container constraints with universal `box-sizing: border-box`.
- **Touch-Friendly UX**: Minimum touch target of 44x44px for buttons and navigation items; accessible animated mobile drawer with backdrop overlay.
- **Adaptive 3D**: Throttled particle counts (400 on mobile vs. 1,200 on desktop) and capped pixel ratio (`Math.min(window.devicePixelRatio, 2)`).
- **Reduced Motion Support**: Complete compliance with `prefers-reduced-motion: reduce`.

#### Responsive Testing Verification Matrix
| Viewport Width | Device Target | Layout Adaptation &amp; Verification | Status |
|---|---|---|---|
| **360px** | Mobile Portrait (Compact) | Single column grid, hamburger drawer active, 3D particles reduced to 400, touch targets &ge; 44px, zero horizontal scrolling. | **Pass** |
| **768px** | Tablet Portrait / Foldables | 2-column project grid, expanded stats ribbon, interactive 3D sphere scaled to 1.9 radius with drag rotation. | **Pass** |
| **1024px** | Laptop / Desktop Small | Full desktop navigation bar visible, 3-column project cards, hero 3D camera mouse parallax activated, 3D tilt effects live. | **Pass** |
| **1440px+** | Large Desktop / Ultrawide | Max container width constraint (1200px) with centered alignment, full particle fidelity (1200 points), smooth scroll reveal transitions. | **Pass** |

### SKILL 3: UI DEVELOPMENT &amp; DESIGN SYSTEMS
- **Design Tokens**: Centralized `:root` and `[data-theme="light"]` custom properties for colors, shadows, borders, and spacing.
- **Reusable Component Set**: Navbar, mobile drawer, primary/secondary/ghost buttons, 3D tilt cards, skill chips, timeline items, and form status alerts.
- **WCAG AA Compliance**: High-contrast ratios (> 4.5:1 for body copy and > 3:1 for titles) in both themes.
- **Micro-Interactions**: Hover elevation, button active states, input focus glow, and smooth preloader progress bar.

### SKILL 4: WEBSITE DEPLOYMENT

#### Step-by-Step GitHub Pages Deployment (Primary)
1. Initialize local repository:
   ```bash
   cd "E:\AUSPIFY INTERN\portfolio-3d"
   git init
   git add .
   git commit -m "feat: complete production 3D portfolio"
   ```
2. Link remote repository:
   ```bash
   git remote add origin https://github.com/HariomVijayKumbhar/portfolio-3d.git
   git branch -M main
   git push -u origin main
   ```
3. Enable GitHub Pages:
   - Navigate to **Settings > Pages** in your GitHub repository.
   - Under **Build and deployment > Source**, select **Deploy from a branch**.
   - Set Branch to `main` and folder to `/ (root)`. Click **Save**.
4. Live URL:
   - Accessible within 1-2 minutes at: `https://hariomvijaykumbhar.github.io/portfolio-3d/`

#### Step-by-Step Netlify Deployment (Alternative)
1. Log in to [Netlify](https://app.netlify.com/).
2. Drag and drop the `portfolio-3d` directory directly into the Netlify Sites dashboard.
3. Your site deploys instantly with SSL and continuous CDN delivery.

---

## 💡 Five Creative Upgrades

1. **Interactive Custom GLTF 3D Avatar**: Export a stylized low-poly 3D character into `assets/models/avatar.glb` and render it in `hero3d.js` using Three.js `GLTFLoader`.
2. **Audio-Reactive Sound Waves**: Integrate Web Audio API with Three.js shaders so that low-poly shapes gently pulse to background ambient music.
3. **Cursor Glow Trail**: Add a subtle glowing particle trail following the user's cursor across the screen using an HTML5 Canvas overlay.
4. **Interactive 3D Project Preview Lightbox**: Clicking "View 3D Model" on a project card opens a full-screen interactive 3D model inspection lightbox with zoom and pan controls.
5. **Terminal / Command Palette (Ctrl+K)**: Implement an interactive developer terminal modal allowing tech recruiters to type commands like `help`, `projects --filter ai`, `download-resume`, or `theme light`.

---

## 👤 Author
- **Name**: Hariom Vijay Kumbhar
- **Role**: Full Stack Developer | AI Application Developer
- **LinkedIn**: [linkedin.com/in/hariom-kumbhar-4421a133b/](https://www.linkedin.com/in/hariom-kumbhar-4421a133b/)
- **GitHub**: [github.com/HariomVijayKumbhar](https://github.com/HariomVijayKumbhar)
