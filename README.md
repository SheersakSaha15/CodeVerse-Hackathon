# N.O.V.A — Official Product & Documentation Website

Standalone Next.js + TypeScript + Tailwind CSS + MDX website for **N.O.V.A**, a local-first AI desktop assistant for Windows.

## Quick Start

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Base canonical URL for metadata, Open Graph, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_GITHUB_OWNER` | Public | GitHub repository owner for GitHub links and live GitHub Releases lookups. |
| `NEXT_PUBLIC_GITHUB_REPO` | Public | GitHub repository name for GitHub links and live GitHub Releases lookups. |
| `GITHUB_RELEASE_TOKEN` | Server-only | Optional GitHub PAT for higher server-side Releases API rate limits. Never expose publicly. |
| `RELEASE_MANIFEST_URL` | Server-only | Optional JSON release manifest URL as an alternative to GitHub Releases. |
| `NEXT_PUBLIC_SUPPORT_URL` | Public | Optional external support URL (omitted from footer when empty). |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Public | Optional support email address (omitted from footer when empty). |

When neither GitHub Releases nor `RELEASE_MANIFEST_URL` is configured, `/download` cleanly renders a **Pre-release / Download coming soon** state without fabricating download URLs, version numbers, sizes, or checksums.

## Scripts

- `npm run dev` — Run local development server
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run lint` — Run ESLint
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
