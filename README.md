# Notepad-like Portfolio

A minimalist, artistic portfolio website built with Next.js and Tailwind CSS. Features a notepad aesthetic with dark/light mode support.

## Design Language

- **Aesthetic**: Notepad-like, artistic, and minimal
- **Typography**: Monospace fonts for a typewriter feel
- **Elements**: Dashed borders, simple cards, clean spacing
- **Modes**: Full dark and light mode support

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Navigation bar
│   ├── ThemeToggle.tsx     # Dark/light mode toggle
│   ├── ProjectCard.tsx     # Project card component
│   └── SocialLinks.tsx     # Social links section
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

### Customization

#### 1. Update Project Information

Edit `app/page.tsx` and replace the placeholder values:

- `[Project Name 1]`, `[Project Name 2]`, `[Project Name 3]` - Your project names
- `[One-line description...]` - Project descriptions
- Vercel links with your deployed project URLs
- GitHub links with your repository URLs

#### 2. Update Social Links

In `app/page.tsx`, update the `SocialLinks` component with:

```tsx
<SocialLinks
  githubUrl="https://github.com/your-username"
  linkedinUrl="https://linkedin.com/in/your-profile"
  emailAddress="your-email@example.com"
/>
```

#### 3. Styling Customization

Modify `tailwind.config.ts` to customize colors, fonts, and other design elements.

The `notepad` color scheme in Tailwind config includes:
- `notepad-light`: Light theme background
- `notepad-dark`: Dark theme background
- `notepad-paper`: Card background
- `notepad-accent`: Accent color

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click

```bash
npm run build
npm run start
```

## Features

✅ Dark/Light mode with localStorage persistence
✅ Responsive design
✅ Notepad aesthetic with dashed borders
✅ Project showcase with Vercel and GitHub links
✅ Social links section
✅ Built with Next.js 14 and Tailwind CSS
✅ TypeScript support
✅ ESLint configuration

## Make It Your Own

1. Replace all `[placeholder]` text with your actual information
2. Update the hero section text to introduce yourself
3. Add your 3 Vercel project deployments
4. Add your GitHub, LinkedIn, and email links
5. Deploy to Vercel

## License

Feel free to use this template for your portfolio!
