# CITYPULSE — International City Events & Culture Discovery Platform

**CITYPULSE** is a static, mobile-first web application styled as an international editorial events and culture magazine. It features a deep midnight palette, warm ivory typography, electric orange accents, 14 curated demonstration events across global cities, live search and filtering, persistent favourites via `localStorage`, accessible modals, WhatsApp concierge link generation, and client-side form validation.

> **Demonstration Notice:** All event listings, schedules, ticket prices, and editorial dispatches inside CITYPULSE are **illustrative sample data** built for a static portfolio showcase. They are not verified real-world ticketed schedules, and no live external API is connected.

---

## Project Structure

This project intentionally contains **four files**, using pure vanilla HTML, CSS, and JavaScript with zero frameworks or build tools:

```text
citypulse/
├── index.html   # Semantic HTML5 structure, SEO/Open Graph meta, landmarks, modal & form markup
├── style.css    # Mobile-first CSS custom properties, Flexbox, Grid, transitions & reduced-motion support
├── script.js    # Central state management, 14 sample events, safe DOM rendering, localStorage & validation
└── README.md    # Architecture guide, API transition notes, and GitHub Pages deployment instructions
```

---

## Features & Cumulative Web Engineering Concepts

- **Day 1 — Semantic HTML:** Proper document skeleton, skip-navigation link, landmark elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), and logical heading hierarchy (`<h1>` through `<h3>`).
- **Day 2 — CSS Architecture:** Centralised `:root` design tokens, CSS Grid (including an asymmetric editorial featured layout), Flexbox controls, high-contrast midnight/ivory/orange palette, and generous whitespace.
- **Day 3 — Responsive Design & Motion:** Mobile-first breakpoints (`320px+` up to wide desktop), `IntersectionObserver` scroll reveals, GPU-friendly `transform`/`opacity` animations, and `@media (prefers-reduced-motion: reduce)` support.
- **Day 4 — Vanilla JavaScript & Persistence:** Modular IIFE architecture, delegated event listeners, dynamic card rendering, and `localStorage` persistence for saved event IDs (`citypulse_saved_event_ids_v1`).
- **Day 5 — APIs (Conceptual Readiness):** Structured demonstration dataset (`EVENTS_DATA`) ready to be swapped for a real REST or GraphQL API (explained below).
- **Day 6 — Central State Management:** Single `state` object tracking `searchQuery`, `activeCategory`, `sortBy`, `onlySaved`, `savedIds`, `modalEventId`, `savedDrawerOpen`, `mobileMenuOpen`, and form submission locks so the UI stays consistent.
- **Day 7 — Performance:** Hero image loaded eagerly with `fetchpriority="high"`, below-the-fold images using `loading="lazy"`, `decoding="async"`, `srcset`/`sizes`, explicit `width`/`height` dimensions to prevent layout shift, and debounced search input.
- **Day 8 — Accessibility & SEO:** Keyboard-trapped modals (`Tab`, `Shift+Tab`, `Escape`), focus restoration on close, `aria-pressed` / `aria-expanded` / `aria-invalid` / `aria-live="polite"` attributes, descriptive `alt` text, SEO description, and Open Graph metadata.
- **Day 9 — Validation & Security:** Accessible client-side validation on all enquiry fields, duplicate-submission cooldown protection, safe DOM creation via `document.createElement` and `textContent` (no `eval` or unsafe HTML injection), and zero storage of personal form data in `localStorage`.
- **Day 10 — Static Deployment Readiness:** 100% relative asset paths (`./style.css`, `./script.js`), no secrets or private keys, and full compatibility with GitHub Pages subdirectories.

---

## How a Real Event API Would Replace the Demonstration Dataset

Currently, `script.js` reads from an in-memory array named `EVENTS_DATA`. In a production version backed by a live API (such as Ticketmaster, Eventbrite, or a custom Node/Django backend):

1. **Fetch Data Asynchronously:** Replace the static `EVENTS_DATA` array with an `async function fetchEvents()` call using `fetch('https://api.example.com/v1/events')`.
2. **Add Loading & Error States:** Extend the central `state` object with `isLoading: true` and `apiError: null`, showing skeleton placeholders while fetching and a retry button if the network request fails.
3. **Server-Side Search & Pagination:** Instead of filtering 14 items in the browser, pass query parameters (e.g., `?q=jazz&category=Music&sort=date&page=1`) to the API and render paginated results.
4. **Protect API Keys:** Never place private API keys inside client-side `script.js`. Always proxy authenticated API calls through your own backend or serverless function.

---

## Frontend Validation vs. Backend Validation

The **Weekly Dispatch & Concierge Enquiry** form in CITYPULSE validates required fields, email format, minimum message length, and duplicate submissions directly in the browser.

- **Why frontend validation helps:** It gives visitors immediate, accessible feedback without reloading the page.
- **Why frontend validation is never enough:** Anyone can bypass browser JavaScript using developer tools or direct HTTP requests (`curl`). In a real production application, the server/backend **must always re-validate, sanitise, rate-limit, and authenticate** every incoming request before storing data or sending emails.
- **Privacy Note:** Because CITYPULSE is a static demo, submitted enquiry details are **never transmitted** and **never stored in `localStorage`**. Only your bookmarked event IDs are saved locally.

---

## Previewing Locally

Because CITYPULSE uses pure static files, you can open `index.html` directly in a browser or serve it with a lightweight local server (recommended so relative paths behave identically to GitHub Pages):

```bash
# Option 1: Using Python 3
python3 -m http.server 8000

# Option 2: Using Node.js
npx serve .
```

Then visit `http://localhost:8000` in your browser.

---

## Beginner's Guide: Git, GitHub & Free Deployment on GitHub Pages

> **Status Note:** This workspace contains the local project files only. They have **not** yet been committed, pushed to GitHub, or published live. Follow the steps below when you are ready to publish.

### 1. What Git Does
**Git** is a version control system installed on your computer. It records snapshots ("commits") of your project files over time so you can track every change, experiment safely, and roll back mistakes whenever needed.

### 2. What GitHub Does
**GitHub** is a cloud website that hosts Git repositories online. It stores a backup of your code, lets you collaborate with others, and provides **GitHub Pages**—a free service that turns static HTML/CSS/JS repositories into live public websites.

### 3. Essential Git Commands Explained
When working from a terminal inside your project folder:

- `git init` — Initialises a brand-new, empty Git repository inside your current project folder (creates a hidden `.git` folder to track history).
- `git add .` — Stages **all** new and modified files in the current folder, preparing them to be included in your next snapshot.
- `git commit -m "Initial project"` — Saves a permanent snapshot of your staged files into Git history, attached to the descriptive message `"Initial project"`.
- `git push` — Uploads your local commits to your remote GitHub repository so your online copy matches your computer.

### 4. How to Create a GitHub Repository
1. Sign in at [github.com](https://github.com) (create a free account if you do not have one).
2. Click the **+** icon in the top-right corner and choose **New repository**.
3. Name your repository (for example, `citypulse`), keep it **Public**, and leave "Add a README" unchecked (since you already have `README.md`).
4. Click **Create repository**.

### 5. How to Upload the Four Project Files
You can upload using **Git in your terminal** (recommended) or via GitHub's web uploader:

**Option A — Using Git in your terminal:**
```bash
git init
git add .
git commit -m "Initial project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/citypulse.git
git push -u origin main
```

**Option B — Using the GitHub website:**
1. On your empty repository page, click **uploading an existing file**.
2. Drag and drop `index.html`, `style.css`, `script.js`, and `README.md`.
3. Add a commit message (`Initial project`) and click **Commit changes**.

### 6. How to Enable GitHub Pages
1. Open your repository on GitHub and click **Settings** (top tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.

### 7. How to Find Your Published Website Link
1. Wait 1–2 minutes for GitHub Actions to finish deploying.
2. Refresh the **Settings → Pages** screen.
3. Your live URL will appear at the top of the page in this format:
   `https://YOUR-USERNAME.github.io/citypulse/`

### 8. How to Update the Website After Making Changes
Whenever you edit `index.html`, `style.css`, `script.js`, or `README.md` locally, run:

```bash
git add .
git commit -m "Describe the update you made"
git push
```

GitHub Pages will automatically rebuild and publish your updated site within a minute or two.
