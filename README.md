# Zaheer Ahmed — Personal Portfolio

Personal portfolio website of **Zaheer Ahmed** — Full-Stack & AI Software Engineer.

The site is a single-page portfolio redesigned around an **iOS 27 "Liquid Glass"** visual
language: one refined light theme, frosted glass surfaces, consistent corner radii,
hairline borders, SF-style typography, and calm spring-like motion — with a **three.js**
glass scene animating the hero.

## ✨ Features

- **iOS 27 Liquid Glass UI (light theme):** floating glass navigation capsule with
  scroll-spy active states and a scroll-progress line, frosted cards, pill buttons,
  grouped-list contact panel, and consistent elevation/radius tokens.
- **three.js hero scene:** refractive glass pebbles with mouse parallax that render a
  static frame under `prefers-reduced-motion` and pause offscreen/hidden tabs.
- **Preserved original work:** terminal hero visual, orbital profile, skill marquees,
  project showcase with GitHub sync, achievements timeline, and Resend contact form.
- **CV-fresh content:** skills, certifications, hackathon wins, leadership roles, and
  project copy synced from the latest CV.
- **Accessible & performant:** skip link, visible focus states, labelled form fields with
  inline errors, 44px touch targets, `prefers-reduced-motion` support, code-split 3D
  bundle, and responsive layouts from 375px up.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19
- **Styling:** Tailwind CSS 4 with a custom design-token layer (`src/app/globals.css`)
- **3D:** three.js (hero scene, dynamically imported)
- **Language:** TypeScript
- **Email:** Resend API
- **Icons:** Iconify (Lucide for UI, brand logos for tech)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/zaheer-ahmed77/portfolio_Website.git
cd portfolio_Website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env.local` file in the root directory with your Resend credentials:

```env
RESEND_EMAIL_API_KEY="your_resend_api_key"
SENDER_EMAIL="onboarding@resend.dev"
RECEIVING_EMAIL="your_email@example.com"
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Design system

Design decisions are documented in
[`design-system/zaheer-ahmed-portfolio/MASTER.md`](design-system/zaheer-ahmed-portfolio/MASTER.md)
(generated with the ui-ux-pro-max skill).

## 📬 Contact

- **Email:** za5528788@gmail.com
- **LinkedIn:** [zaheer-ahmed77](https://linkedin.com/in/zaheer-ahmed77/)
- **GitHub:** [@zaheer-ahmed77](https://github.com/zaheer-ahmed77)
