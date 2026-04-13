# Haseeb's Portfolio

A notepad-aesthetic portfolio built with Next.js and Tailwind CSS. Monospace fonts, dashed borders, terminal-style syntax — minimal by design.

---

## Stack

- **Framework** — Next.js 14
- **Styling** — Tailwind CSS
- **Language** — TypeScript
- **Deployment** — Vercel

---

## Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main page (hero, projects, connect)
│   └── globals.css      # Global styles + notepad theme
├── components/
│   ├── Navigation.tsx   # Top nav with "projects" and "connect" links
│   ├── ThemeToggle.tsx  # Dark/light mode toggle
│   ├── ProjectCard.tsx  # Individual project card with visit button
│   └── SocialLinks.tsx  # GitHub, LinkedIn, email section
├── tailwind.config.ts
└── next.config.js
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Projects

Currently showcasing:

| Project | Description |
|---|---|
| Maps | Learn using mindmaps and AI |
| Rethinking Prosperity | Exposing what GDP can't measure |
| — | Third project slot (in progress) |

To add or update a project, edit the project list in `app/page.tsx` and update the name, description, and Vercel/GitHub URLs.

---

## Connect

- **GitHub** — [github.com/HaseebUllahButt](https://github.com/HaseebUllahButt/)
- **LinkedIn** — [linkedin.com/in/haseeb-ullah-a07381285](https://www.linkedin.com/in/haseeb-ullah-a07381285/)
- **Email** — haseebullahbutt07@gmail.com

---

## Design Notes

The site uses a consistent terminal/notepad visual language:

- `>` and `→` prefixes on headings and interactive elements
- Monospace font throughout (`font-mono`)
- Dashed borders on all cards
- `// comments` used as subtext and captions
- Light parchment background (`notepad-paper`) with a subtle warm tone

Dark and light modes are both supported, with the preference saved to `localStorage`.

---

## Deployment

Deployed on Vercel. To deploy your own fork:

```bash
npm run build
```

Then push to GitHub and import the repo on [vercel.com](https://vercel.com).
