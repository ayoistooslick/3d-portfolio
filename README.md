<div align="center">

# ayoistooslick / 3D Portfolio

**An interactive portfolio built around a 3D keyboard.** Each key represents a skill. Explore projects, inspect the stack and get in touch.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Live:** https://ayoistooslick-3d-portfolio-ayoistooslicks-projects.vercel.app

</div>

## About

This is the personal portfolio of **Ayodele Ayokunle David**, known online as **ayoistooslick**. It highlights selected work including Lintel, PlainScript, PALIM and Deyra.

This repository is a customized fork of [Naresh Khatri's 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio). The original MIT license and upstream attribution are retained. The identity, project content, links and profile data in this fork have been replaced with my own.

## Stack

- Next.js 16, React 19 and TypeScript
- Tailwind CSS and Radix UI
- Three.js, React Three Fiber and Chibi3D
- GSAP and Motion
- Optional Resend contact delivery and optional realtime features

## Run locally

Requirements: Node.js 20.9+ and pnpm 11.

```bash
git clone https://github.com/ayoistooslick/3d-portfolio.git
cd 3d-portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | No | Set to `true` after configuring Resend; otherwise visitors get a direct email link. |
| `RESEND_API_KEY` | For contact email | Sends contact form submissions through Resend. |
| `PORTFOLIO_EMAIL_FROM` | No | Optional verified sender address for Resend. |
| `NEXT_PUBLIC_WS_URL` | No | Enables optional realtime presence, cursors and chat. |
| `UMAMI_SITE_ID` | No | Enables Umami analytics. |
| `UMAMI_DOMAIN` | No | Custom Umami script host. |
| `NEXT_PUBLIC_PROMO_URL` / `NEXT_PUBLIC_PROMO_TEXT` | No | Optional promotional toast. |

Without optional environment variables, the portfolio remains usable. The contact form requires a valid Resend key and verified sender configuration to deliver messages.

## Customize

- `src/data/config.ts`: name, alias, site URL, email and social profiles.
- `src/data/projects.tsx`: project descriptions, links and technology tags.
- `src/data/constants.ts`: skills and experience/community work.
- `public/assets`: visual assets and 3D models.

## Checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

The source repository is a fork. Please retain the upstream MIT license and attribution when redistributing.
