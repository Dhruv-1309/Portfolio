# Dhruv B — Software Engineer Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15.3-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

A modern, highly interactive personal portfolio website for **Dhruv B**, B.Tech student in Artificial Intelligence & Data Science at KL University (CGPA: **9.58 / 10.0**), specializing in Backend, Full-Stack, and Android Development, and targeting Software Development Engineer (SDE) roles.

---

## 🌟 Key Features & Design System

The portfolio is built with a bespoke UI design system combining six curated interface and animation libraries:

1. **Motion Primitives:**
   - **TextRoll Typography:** Character-by-character rolling transition on the hero headline with spring mechanics.
   - **Magnetic Physics:** Cursor-attracted magnetic elements with refined pull-ratios on logo, CTAs, and interactive links.

2. **Realtime Colors System:**
   - Dynamic real-time palette provider with dark mode foundation (`#080c16`), luminous indigo/cyan accents, accessible contrast ratios, and interactive theme switching.

3. **Haikei Organic Wave Dividers:**
   - Layered, high-contrast SVG mesh transitions and wave ribbons seamlessly partitioning page sections without abrupt layout cuts.

4. **Animaster Lib:**
   - **3D Tilt Cards:** Multi-axis gyro and mouse-perspective cards with realistic specular highlights.
   - **Border Beam:** Continuous, multi-stop gradient light beams traversing the borders of featured projects and the resume spotlight card.

5. **Skiper UI Infinite Marquee:**
   - Smooth, loop-accelerated core technology ribbon visible above the fold on the home view showcasing Java, Spring Boot, React, Next.js, TypeScript, PostgreSQL, and Kotlin.

6. **Vengeance UI Floating Dock:**
   - macOS-inspired bottom floating dock with distance-based icon magnification, active section tracking, and auto-hide on cursor inactivity.

7. **Accessibility & Usability (WCAG AA):**
   - 30 usability and accessibility heuristics resolved.
   - Native `useReducedMotion` support respecting user vestibular preferences.
   - Semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<footer>`).
   - RequestAnimationFrame (`rAF`) scroll-throttled navigation tracking.

---

## 📂 Verified Projects Showcase

All portfolio projects directly mirror verified production repositories and academic builds:

| Project | Description | Stack |
| :--- | :--- | :--- |
| **[DSA Tracker](https://github.com/Dhruv-1309/dsa-tracker)** | Full-stack problem practice platform with 35 REST APIs, 10 controllers, 8 PostgreSQL tables, stateless JJWT + OAuth auth, @BatchSize N+1 optimization, and spaced repetition. | Java · Spring Boot · Spring Security · JPA/Hibernate · PostgreSQL · React (Vite) · TypeScript · Maven |
| **[Contestory (CodeCountdown)](https://github.com/Dhruv-1309/Contestory)** | Native Android app synchronizing live & upcoming contests across Codeforces, LeetCode, CodeChef, and AtCoder with reactive filters and persistent reboot-resilient reminders. | Kotlin · Android SDK · MVVM · Repository Pattern · Retrofit 2 · Coroutines · LiveData · Material 3 · AlarmManager |
| **[PocketLog](https://github.com/Dhruv-1309/pocketlog)** ([Live Demo](https://digital-spending-tracker.vercel.app/)) | Privacy-first personal finance monorepo with exact integer-paise math, IndexedDB offline sync, AES-256-GCM backups, TOTP 2FA, Z-score anomaly detection (\|Z\| > 2), and `pg-boss` recurring Autopay. | TypeScript · React 19 · Express 5 · PostgreSQL · Prisma · Tailwind CSS · Chart.js · Firebase Auth |

---

## 🏆 Achievements & Competitive Programming

- **Codolio Profile:** [codolio.com/profile/Dhruv_13](https://codolio.com/profile/Dhruv_13)
- **Competitive Problems Solved:** **968+** algorithmic and competitive programming problems across LeetCode, CodeChef, Codeforces, AtCoder, GeeksforGeeks, and HackerRank over **240+ active coding days**.
- **Rated Contests:** **146** rated contests across all platforms.
- **LeetCode Milestones:** Earned the **100 Days Badge (2026)** and **50 Days Badge (2026)** (257 DSA solved, 43 contests, peak rating 1,439).
- **CodeChef Badges:** **500+ Problems Solved** and **50+ Contests** badges (677 solved across 96 contests).
- **Certifications:** AI Fluency for Students – Certificate of Completion (2024).

---

## 🎓 Academic Credentials

- **Degree:** Bachelor of Technology in Artificial Intelligence & Data Science
- **Institution:** KL University (Koneru Lakshmaiah Education Foundation)
- **Duration:** 2024 – 2028 (Expected)
- **Current CGPA:** **9.58 / 10.0**
- **Target Roles:** Software Development Engineer (SDE) Intern, Backend / Full-Stack Engineer

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- **Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://motion.dev/) & [Motion DOM](https://motion.dev/)
- **Components:** [Radix UI](https://www.radix-ui.com/) primitives
- **Icons:** [Lucide Icons](https://lucide.dev/), [Tabler Icons](https://tabler-icons.io/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Dhruv-1309/Portfolio.git
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
npm run start
```

---

## 🚢 Deployment (Vercel)

The repository is configured for one-click continuous deployment on [Vercel](https://vercel.com):

1. Push your changes to the `main` branch on GitHub.
2. Link the repository to your Vercel project at [vercel.com/new](https://vercel.com/new).
3. The Next.js App Router project is automatically detected with zero extra configuration.

---

## 📬 Contact & Links

- **GitHub:** [@Dhruv-1309](https://github.com/Dhruv-1309)
- **LinkedIn:** [dhruvb-tech](https://linkedin.com/in/dhruvb-tech)
- **Codolio:** [Dhruv_13](https://codolio.com/profile/Dhruv_13)
- **Email:** [dhruvb324@gmail.com](mailto:dhruvb324@gmail.com)
