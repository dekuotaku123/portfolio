# Sourav Ram Mani — Portfolio

A fast, accessible developer portfolio built with **Next.js**, **Tailwind CSS** and **Framer Motion**, with an editorial look, an interactive graph background and a data-driven component architecture.

🔗 **Live:** [portfolio-mu-blue-25.vercel.app](https://portfolio-mu-blue-25.vercel.app/)

---

## Tech stack

- **Framework:** [Next.js](https://nextjs.org) (App Router, statically prerendered)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animation:** [Framer Motion](https://motion.dev)
- **Fonts:** Inter, Playfair Display and JetBrains Mono, self-hosted via `next/font`
- **Icons:** `lucide-react`, `react-icons`
- **Language:** TypeScript

## Highlights

- **Content lives in one file.** Every project, skill, certification and contact link is in [`lib/data.ts`](lib/data.ts); the components only render it.
- **Responsive navigation.** A sticky header with a mobile menu, plus a scroll-synced side rail on desktop.
- **Accessible.** Skip link, visible focus rings, semantic lists and landmarks, `aria-current` on the active section, and full support for the OS "reduce motion" setting.
- **Efficient background.** The graph canvas renders at device pixel ratio, uses fewer nodes on small screens and pauses when the tab is hidden.
- **SEO ready.** Open Graph and Twitter metadata, theme colour and canonical base URL.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Project structure

```text
app/
├── globals.css            # Theme tokens, type roles, focus and reduced-motion styles
├── layout.tsx             # Fonts, metadata, providers
└── page.tsx               # Page composition
components/
├── Providers.tsx          # Client providers (MotionConfig)
├── sections/              # Intro, About, Work, Arsenal, Background, Contact
└── ui/                    # SiteHeader, SideRail, SectionHeading, SpotlightCard, Tag,
                           # Reveal, MagneticButton, MarqueeBanner, InteractiveGraphCanvas
lib/
├── data.ts                # All portfolio content
├── useActiveSection.ts    # Scroll-spy hook shared by both navigations
└── utils.ts               # cn() class-name helper
```

## Updating content

Edit [`lib/data.ts`](lib/data.ts). To add a project, append an object to `projects`; it appears in the Work section automatically. Leave `repo` out to hide its source link.
