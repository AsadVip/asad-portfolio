# ASAD CHAUDHARY — Creative Developer Portfolio

Personal portfolio website for **Asad Chaudhary** (*Full Stack Web Developer & Creative Digital Professional*, **MAC Digital Agency** — Pakistan).

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Motion for React**, **GSAP**, and **Lucide React**.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom editorial CSS utilities in `src/styles/globals.css`
- **Motion:** Motion for React (`motion/react`) + GSAP (`ScrollTrigger`) with full `prefers-reduced-motion` support
- **Icons:** Lucide React (`lucide-react`)

---

## Folder Structure

```text
├── public/
│   ├── images/
│   │   ├── portrait/       # Approved personal portrait or stylized 3D portrait
│   │   ├── projects/       # Real optimized WebP/AVIF project screenshots (16:10)
│   │   ├── about/          # Genuine workspace, design, or portrait strip photos (4:5)
│   │   └── decorative/     # 3D decorative geometric SVG accents
│   ├── icons/              # Brand monogram SVG
│   └── fonts/              # Optional self-hosted .woff2 fonts
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Preloader.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SectionHeading.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Services.tsx
│   │   ├── Skills.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── projects.ts     # Typed portfolio projects list
│   │   └── site.ts         # Personal identity, services, skills, links & testimonials
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── package.json
└── README.md
```

---

## Local Development Setup

### Prerequisites

- **Node.js** LTS (v20+ recommended)
- **npm**
- **Git**

### Install & Run

```powershell
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Lint & Production Build

```powershell
npm run lint
npm run build
npm run preview
```

---

## Supplying Real Assets & Updating Content

No stock avatars, fake client screenshots, fake testimonials, or unverified URLs are included. All content and asset slots are centralized in two typed files:

### 1. Personal 3D Portrait (`src/data/site.ts`)
- Your supplied 3D portrait has been processed into a clean, halo-free transparent cutout at `public/images/portrait/asad-3d.webp` (with PNG backup `asad-3d.png`) and is active in `siteData.hero.portraitImage`.
- To swap it later, drop a new WebP/PNG in `public/images/portrait/` and update `hero.portraitImage` in `src/data/site.ts`.

### 2. About Section Visual Strip (`src/data/site.ts`)
1. Drop up to 4 real workspace/craft/brand photos into `public/images/about/` (`about-01.webp` through `about-04.webp`, `800×1000` / `4:5` ratio).
2. Update each `image` property inside `siteData.about.cards` in `src/data/site.ts`.

### 3. Selected Projects (`src/data/projects.ts`)
1. Export real project screenshots at `1600×1000` (`16:10` aspect ratio) in WebP/AVIF format and save them in `public/images/projects/` (`project-01.webp`, `project-02.webp`, etc.).
2. Update `title`, `category`, `description`, `image`, `technologies`, `liveUrl` (only if publicly live and verified), and set `isEditablePlaceholder: false` in `src/data/projects.ts`.

### 4. Client Testimonials (`src/data/site.ts`)
- While `siteData.testimonials` is `[]`, the Clients section displays a restrained `"Testimonials Coming Soon"` card.
- Once approved client quotes are ready, add entries to `siteData.testimonials` in `src/data/site.ts` and the multi-card grid renders automatically.

### 5. Optional Social Links (`src/data/site.ts`)
- Populate `siteData.optionalSocials` (`github`, `linkedin`, `instagram`, `facebook`) with exact profile URLs when ready. Empty strings remain hidden automatically.

---

## Environment Variables (`.env`)

By default, the Contact section validates all fields (`name`, `email`, `subject`, `message`) and dispatches your visitor's formatted brief directly via **WhatsApp (`03337629724`)** or **Email (`macdigitalagency1@gmail.com`)** without requiring a backend database.

If you later connect a verified form endpoint (e.g. Formspree, Web3Forms, or a serverless webhook):

1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Set `VITE_CONTACT_ENDPOINT=https://your-verified-endpoint.example/submit`.
3. Never place private or service-role API keys in frontend `VITE_` variables.

---

## GitHub & Vercel Deployment

### 1. Push to GitHub

```powershell
git init
git add .
git commit -m "Initial Asad Chaudhary portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Confirm settings (auto-detected for Vite):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add environment variables only if `VITE_CONTACT_ENDPOINT` is used.
5. Click **Deploy** and test navigation, mobile menu, project links, and WhatsApp/email actions on desktop and mobile before connecting a custom domain.
