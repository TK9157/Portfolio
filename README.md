# RJ Roshan Dev | TK9157 — Portfolio

A fast, dark-mode personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. Designed to deploy on Vercel with zero backend or API keys required.

## Features

- **Dual-Mode Interface**: Switch seamlessly between a responsive **Visual Mode** (Bento grid) and an interactive **Terminal Mode** (`tk9157@trivandrum:~$`).
- **Interactive Browser Shell**: Supports `help`, `whoami`, `edu`, `courses`, `projects`, `skills`, `setup`, `socials`, `freelance`, `date`, `ls`, `clear`, `exit`, plus `sudo` / `flag` easter eggs, command history (`↑`/`↓`), `Tab` autocomplete, and mobile-friendly quick-command chips.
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

## Adding Your WhatsApp Business Number

In [`src/data/portfolio.ts`](src/data/portfolio.ts), update `SOCIALS.whatsappUrl` with your number:

```ts
whatsappUrl: 'https://wa.me/91XXXXXXXXXX',
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js settings and click **Deploy** (no environment variables required).
