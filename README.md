# Nabil Al Ma'ruf Portfolio Website

Personal software and product engineering portfolio for **Nabil Al Ma'ruf**. Built with React, TypeScript, Vite, Tailwind CSS v4, and React Three Fiber, presenting seven shipped mobile, web, and serverless B2B projects alongside prototype and UI studies.

## Features

- **Editorial Hero & 3D Orbital Canvas**: Warm light-surface layout paired with a React Three Fiber (`@react-three/fiber` + `@react-three/drei`) 3D orbital backdrop and portrait mask.
- **Interactive Stack Anatomy Rig**: Custom isometric SVG architecture diagram with clickable layers and live inspection readouts covering client surfaces, infrastructure and auth, and AI/3D tooling.
- **Featured Project Case Studies**: Seven verified projects presented with category filters (`All`, `Android`, `Web`, `Enterprise`), sticky editorial cards, and a shadcn-style Radix `Dialog` modal detailing problem, solution, architecture, key features, and gallery views.
- **Beyond the Work Lab Gallery**: Eight prototypes, 3D/AI explorations, and UI/brand studies from `src/data/beyondWork.ts` with lightbox inspection.
- **Bilingual Toggle (EN / ID)**: Instant English and Indonesian copy switching across sections, case studies, and navigation via `LanguageContext`.
- **Dark-Contrast Contact Footer**: High-contrast dark footer with one-click email copy, validated inquiry form, and direct GitHub link.

## Tech Stack

Exact packages defined in `package.json`:

| Layer | Libraries |
| --- | --- |
| Core & Build | `react` (`^19.2.4`), `react-dom` (`^19.2.4`), `typescript` (`~5.8.3`), `vite` (`^8.0.3`), `@vitejs/plugin-react` (`^6.0.1`) |
| Styling | `tailwindcss` (`^4.3.5`), `@tailwindcss/vite` (`^4.3.5`), `class-variance-authority` (`^0.7.1`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.5.0`) |
| UI Primitives & Icons | `@radix-ui/react-dialog` (`^1.1.15`), `@radix-ui/react-tabs` (`^1.1.13`), `@radix-ui/react-slot` (`^1.2.4`), `lucide-react` (`^0.577.0`) |
| 3D & Motion | `three` (`^0.183.2`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`), `framer-motion` (`^12.36.0`) |

## Featured Projects

Summary of the 7 case studies defined in `src/data/projects.ts`:

| # | Project | Category | Year | Role | Key Stack | Live Link |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | **LaundryEmme** | Android SaaS | 2026 | Android & Backend Developer | Kotlin 2.0.21, Jetpack Compose, Ktor Client 3.0.1, Supabase Auth & RLS, HTML5/JS | [cekkodelaundrymu.netlify.app](https://cekkodelaundrymu.netlify.app/) |
| 02 | **My UINSA Mobile** | Android Utility | 2026 | Android Developer | Kotlin 2.2.10, Jetpack Compose, Android WebView, Room 2.6.1 + KSP, WorkManager 2.9.0 | - |
| 03 | **KasQ (Buku Kas & Utang)** | Web SaaS | 2026 | Full-Stack Developer | Vanilla JS SPA, Node.js, Express 4.19, Netlify Functions, Supabase PostgreSQL & RLS | - |
| 04 | **QuickInvoice** | Web Utility | 2026 | Frontend Engineer | HTML5, CSS3 (`@media print`), Vanilla JS ES6 Modules, Pub-Sub Store, `html2pdf.js` | - |
| 05 | **EmmeShop (Tokoku)** | Static E-Commerce & AI | 2026 | Full-Stack & AI Integration Developer | HTML5/CSS3, ES6+ Vanilla JS, Supabase Auth & REST, Groq Llama 3.3 70B, Gemini & Pollinations | - |
| 06 | **EmmeDigital Agency** | Agency Platform | 2026 | Frontend & Interaction Developer | HTML5, CSS3 3-Tier Tokens, ES6+ Vanilla JS, Anime.js v3.2.2, Vercel | [emmedigital.vercel.app](https://emmedigital.vercel.app) |
| 07 | **Tritera Sales Order** | B2B Serverless | 2026 | Serverless B2B Systems Developer | Google Apps Script V8, Bootstrap 5.3, Choices.js, Google Sheets & Drive, Xendit REST API v2, Fonnte WA API | - |

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

## Deployment

### Vercel

`vercel.json` configures the Vite framework preset, `npm run build`, `dist` output directory, and SPA fallback rewrites to `/index.html`. Import the repository in Vercel and deploy from `main`.

### GitHub Pages

`.github/workflows/deploy.yml` builds the site on pushes to `main` using Node.js 22 (`npm ci`, `npm run build`) and deploys `./dist` via `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`. `vite.config.ts` sets `base` to `"/PortofolioKece/"` automatically when `process.env.GITHUB_ACTIONS` is present and `"/"` otherwise.

In the GitHub repository settings, set **Pages -> Build and deployment -> Source** to **GitHub Actions**.

## Author & Contact

- **Author**: Nabil Al Ma'ruf
- **Email**: `nabildanemme@gmail.com`
- **GitHub**: [github.com/Nabil-Al-Maruf](https://github.com/Nabil-Al-Maruf)
