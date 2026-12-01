# CordeXGen Innovations (PVT) LTD

Official website and integrated Admin CMS for **CordeXGen Innovations (PVT) LTD** — a digital innovation & software engineering studio building web platforms, mobile applications, enterprise systems, and applied AI solutions.

**Live Website:** [https://cordexgen.vercel.app](https://cordexgen.vercel.app)

![CordeXGen Innovations Home Preview](./public/images/home-preview.jpg)

---

## Key Features

- **Interactive Hero Stage**:
  - **4-Chapter Canvas Showreel** (Web Architecture, Mobile Craft, Enterprise Systems, Applied AI & ML) with play/pause and interactive scrubber.
  - **3D Core Emblem** with selectable styles (*Holographic Prism*, *Classic Orbital Rings*, *Cyber Hex Shield*) and customizable center image/monogram.
- **Auto Day/Night Theme (Light Bulb Toggle)**:
  - Automatically switches to **Light Mode** from `7:00 AM – 6:59 PM` and **Dark Mode** from `7:00 PM – 6:59 AM`, with manual override in the navbar.
- **Company & Service Pages**:
  - Dedicated pages for `/about`, `/services`, `/services/[slug]` (`web-development`, `mobile-development`, `software-solutions`, `ai-it-solutions`), `/careers`, `/privacy`, and `/terms`.
- **Admin CMS & Leads CRM (`/admin`)**:
  - Password-protected SaaS workspace backed by **Firebase Firestore** (CRUD) and **Cloudinary** (image uploads).
  - Customize Brand & Hero, 3D Core Emblem, About & Studio, Services, Portfolio, KPIs, Client Reviews, Tech Stack, Process Steps, Careers, and manage Contact Inquiries.
- **Contact Form & Branded Email Delivery**:
  - Saves inquiries to Firestore and sends styled HTML notification + client confirmation emails via Nodemailer SMTP.
- **SEO & Security**:
  - Dynamic `/sitemap.xml`, `/robots.txt`, OpenGraph & Twitter metadata, `Organization` JSON-LD schema, HTTP security headers, and API rate limiting.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Database & Analytics:** Firebase Firestore (`firebase-admin`) & Firebase Analytics (`firebase`)
- **Media Storage:** Cloudinary (server-signed uploads)
- **Email:** Nodemailer (SMTP)
- **Hosting:** Vercel

---

## Getting Started Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```
   For local Firebase Admin access, place your `serviceAccount.json` in the project root (ignored by `.gitignore`).

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (and [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin Panel).

---

## Production Deployment (Vercel)

Add the variables listed in [`.env.example`](./.env.example) under **Vercel → Project Settings → Environment Variables** (`NEXT_PUBLIC_SITE_URL`, `ADMIN_PASSWORD`, `FIREBASE_SERVICE_ACCOUNT`, `NEXT_PUBLIC_FIREBASE_*`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and `SMTP_*`).
