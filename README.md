# EduAgent – Multi-Agent AI Learning Platform

EduAgent is an AI-powered learning and interview preparation platform built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Cloudflare Pages Functions** powered by the **Gemini API**.

## Features

- **Research Agent** — Generates structured study guides from any topic (`POST /api/research`).
- **Technical Interview** — Dynamically generates coding interview questions, runs a live timer, evaluates submitted code with complexity analysis, and produces a final report (`POST /api/questions`, `POST /api/evaluate`).
- **HR Interview Simulator** — Multi-turn behavioral interview tailored to your role and experience, ending with a detailed feedback report (`POST /api/hr`).
- **ATS Resume Builder** — Classic single-page navy serif template with live A4 preview, local auto-save, AI polishing/tailoring for optional job descriptions (`POST /api/resume`), and selectable-text PDF export.

## Project Structure

```text
.
├── functions/              # Cloudflare Pages Functions (serverless API)
│   ├── _lib/gemini.ts      # Shared Gemini API client helper
│   └── api/
│       ├── evaluate.ts
│       ├── health.ts
│       ├── hr.ts
│       ├── questions.ts
│       ├── research.ts
│       └── resume.ts
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── ResumePreview.tsx
│   ├── data/
│   │   └── sampleResume.ts
│   ├── pages/
│   │   ├── HrPage.tsx
│   │   ├── ResearchPage.tsx
│   │   ├── ResumePage.tsx
│   │   └── TechnicalPage.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── wrangler.toml
```

## Deploy to Cloudflare Pages

1. Connect this GitHub repository to **Cloudflare Workers & Pages → Pages**.
2. Build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** *(leave empty)*
3. Under **Settings → Variables and Secrets**, add:
   - `GEMINI_API_KEY` *(Secret)* — your Gemini API key
   - `GEMINI_MODEL` *(optional)* — defaults to `gemini-3.5-flash-lite` (with automatic fallback to `gemini-3.8-flash` and `gemini-flash-latest`)
4. Deploy and verify `https://<your-site>.pages.dev/api/health`.

## Local Development

```bash
npm install
npm run dev
```

For testing API endpoints locally with Wrangler:

```bash
cp .dev.vars.example .dev.vars   # add your GEMINI_API_KEY
npm run build
npm run pages:dev
```
