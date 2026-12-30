![Portfolio Banner](./public/banner.png)

[![CI](https://github.com/nate-h/nhapeman_v5/actions/workflows/test.yml/badge.svg)](https://github.com/nate-h/nhapeman_v5/actions/workflows/test.yml)
[![Coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/nate-h/nhapeman_v5/badges/coverage.json)](https://github.com/nate-h/nhapeman_v5/actions/workflows/test.yml)

# nhapeman_v5

Personal portfolio website for Nathanial Hapeman ([nhapeman.com](https://nhapeman.com)), built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Overview

- **Hero**: Intro bio, quick Resume CTA, one-click Copy Email button, and social links
- **Experience & Education**: Roles at Anduril Industries, HRL Laboratories, and Applied Invention plus UC Riverside education
- **Projects**: Personal projects grid with accessible detail modals and embedded demos
- **Books**: Horizontal carousel of influential career reads linked to Google Books
- **Space Background**: GPU-composited parallax background (`ParallaxSpace`) with twinkling stars, ringed planet, shooting stars, rocky asteroids, spaceships with jet propulsion and laser pulses, and space invaders (with `prefers-reduced-motion` support)
- **SEO & Social Cards**: Dynamic `1200×630` OpenGraph/Twitter image generation (`app/opengraph-image.tsx`), `robots.ts`, `sitemap.ts`, and `Person` JSON-LD

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

Optionally set `NEXT_PUBLIC_GA_ID` in `.env.local` to enable Google Analytics.

## Scripts

```bash
npm run dev            # Start local Next.js dev server
npm run build          # Build production bundle
npm run start          # Run production server
npm run lint           # Run ESLint
npm run format         # Format files with Prettier
npm run format:check   # Check formatting
npm test               # Run Vitest suite
npm run test:coverage  # Run Vitest with V8 coverage summary
```

## Project Structure

```text
nhapeman_v5/
├── app/
│   ├── layout.tsx            # Root layout, metadata, JSON-LD, background layer
│   ├── page.tsx              # Main portfolio page
│   ├── not-found.tsx         # Custom space-themed 404 page
│   ├── globals.css           # Tailwind v4 imports, theme base, modal typography
│   ├── opengraph-image.tsx   # Dynamic 1200x630 OpenGraph card
│   ├── twitter-image.tsx     # Twitter card re-export
│   ├── robots.ts             # robots.txt route
│   └── sitemap.ts            # sitemap.xml route
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── CopyEmailButton.tsx
│   ├── sections/             # Hero, Experience, Projects, Books
│   └── space/                # ParallaxSpace, Planet, Spaceship, Asteroid, Alien, Star
├── lib/
│   ├── experience.ts         # Work history & education data
│   ├── projects.tsx          # Featured projects & modal write-ups
│   └── books.ts              # Career reading list
├── types/
│   └── index.ts
└── public/
    ├── banner.png            # README banner
    ├── resume.pdf            # Public resume PDF
    ├── books/                # Book cover images
    └── logos/                # Company/project logos & space background
```
