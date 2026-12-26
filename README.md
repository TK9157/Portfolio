# RJ Roshan Dev | TK9157 — Portfolio

A fast, dark-mode personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. Designed to deploy on Vercel with zero exposed contact info.

## Features

- **Dual-Mode Interface**: Switch seamlessly between a responsive **Visual Mode** (Bento grid) and an interactive **Terminal Mode** (`tk9157@trivandrum:~$`).
- **Interactive Browser Shell**: Supports `help`, `whoami`, `edu`, `courses`, `projects`, `skills`, `setup`, `socials`, `dm`, `freelance`, `date`, `ls`, `clear`, `exit`, plus `sudo` / `flag` easter eggs, command history (`↑`/`↓`), `Tab` autocomplete, and mobile-friendly quick-command chips.
- **Private "Send a DM" Relay**: Built-in modal accessible from the Hero, Footer, and Terminal (`dm` / `socials`). Posts via `/api/dm` directly to a server-side Discord webhook with honeypot bot filtering and per-IP rate limiting — zero phone numbers, emails, or webhook URLs exposed client-side.
- **Custom Favicon & OpenGraph Card**: Includes `src/app/icon.svg` and a dynamic `src/app/opengraph-image.tsx` preview card.
- **Verified Identity & Education**: Plus One (+1) Computer Science student at GMHSS Thycaud, Little KITEs — State Level, and Kerala SSLC (May 2026).
- **Offenso Hackers Academy Tracks**: Active Focus and Enrolled Track badges (no arbitrary progress percentages).
- **Full Arsenal & 10 Featured Builds**: Filterable Bento project grid (`All`, `Web & Apps`, `IoT & Systems`, `Cybersecurity`) with clickable detail modals and live site, mirror, and GitHub links.
- **Single Data Source**: Update profile details, links, courses, or projects anytime in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables (Private DM Form)

Copy `.env.example` to `.env.local` and set your Discord webhook URL:

```env
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
```

On **Vercel**, add `DISCORD_WEBHOOK_URL` under **Project Settings → Environment Variables** and redeploy. If unset, the site builds cleanly and `/api/dm` gracefully returns HTTP `503`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add `DISCORD_WEBHOOK_URL` in Environment Variables (optional, recommended for DMs) and click **Deploy**.
