# LexRadar

Automated judicial deadline monitoring platform built with **Next.js, TypeScript, Tailwind CSS, and background workers**. Designed to scan official Brazilian court gazettes (**DJEN / CNJ**), extract procedural publications, and prevent missed legal deadlines.

## Highlights

- **Automated Gazette Worker (`worker/`)**: Periodically fetches and parses court publications from DJEN/CNJ sources.
- **Deadline Extraction & Risk Triage**: Organizes incoming legal notices by urgency, court, and procedural deadline.
- **Modern Full-Stack UI**: Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons
- **Worker / Ingestion**: Node.js / TypeScript background pipeline

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
npm run build
npm start
```

## License

MIT
