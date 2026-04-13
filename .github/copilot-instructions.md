# Portfolio Website - Project Instructions

## Overview
A minimalist, artistic portfolio website with a notepad-like design language, built with Next.js, React, Tailwind CSS, and TypeScript.

## Design Language
- **Aesthetic**: Notepad aesthetic with dashed borders, monospace typography, and artistic minimalism
- **Modes**: Full dark mode and light mode support with localStorage persistence
- **Color Scheme**: Soft light theme (cream/beige) and dark theme with gray/charcoal background
- **Typography**: Monospace fonts (Courier New) for typewriter feel

## Project Structure
```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page with all sections
│   └── globals.css         # Global Tailwind styles and custom CSS
├── components/
│   ├── Navigation.tsx      # Top navigation bar
│   ├── ThemeToggle.tsx     # Dark/light mode toggle button
│   ├── ProjectCard.tsx     # Reusable project card component
│   └── SocialLinks.tsx     # Social media and contact links
├── .github/
│   └── copilot-instructions.md  # This file
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS theme customization
├── tsconfig.json           # TypeScript configuration
├── postcss.config.js       # PostCSS configuration
├── .eslintrc.json          # ESLint configuration
├── .gitignore              # Git ignore rules
└── README.md               # Project documentation
```

## Key Features
- ✅ Dark/Light mode toggle with localStorage
- ✅ Responsive notepad-like card design
- ✅ 3 Project card slots with Vercel deployment links and GitHub code links
- ✅ Social links section for GitHub, LinkedIn, and Email
- ✅ Artistic minimalist design with dashed borders
- ✅ Monospace typography throughout
- ✅ Built with Next.js 14+ and React 18
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ ESLint for code quality

## Customization Guide

### 1. Update Project Cards (app/page.tsx)
Replace the ProjectCard components with your actual project information:
```tsx
<ProjectCard
  projectName="Your Project Name"
  description="Brief description of what your project does"
  vercelLink="https://your-vercel-deployment.vercel.app"
  githubLink="https://github.com/your-username/your-repo"
/>
```

### 2. Update Social Links (app/page.tsx)
Replace the SocialLinks component URLs:
```tsx
<SocialLinks
  githubUrl="https://github.com/your-username"
  linkedinUrl="https://linkedin.com/in/your-profile"
  emailAddress="your.email@example.com"
/>
```

### 3. Update Hero Text (app/page.tsx)
Modify the introduction text in the first notepad-card section to personalize your portfolio.

### 4. Styling Customization (tailwind.config.ts)
Modify the Tailwind configuration to adjust:
- Color palette (notepad-light, notepad-dark, etc.)
- Font families (currently monospace/Courier New)
- Spacing and sizing scales
- Custom utilities

### 5. Deploy to Vercel
1. Push repository to GitHub
2. Import at vercel.com
3. Deploy automatically on each push

## Development

### Installation
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```
Opens at http://localhost:3000

### Build for Production
```bash
npm run build
npm start
```

### Run ESLint
```bash
npm run lint
```

## Design Details

### Color Palette
- **Light Mode Background**: `#fef9f3` (warm cream)
- **Dark Mode Background**: `#1a1a1a` (deep charcoal)
- **Card Background**: `#fffbf7` (off-white in light), `#111111` (dark gray in dark)
- **Accent Color**: `#8b8b7a` (muted olive)

### Typography
- **Primary Font**: Courier New, monospace
- **Letter Spacing**: 0.05em for typewriter feel
- **Line Height**: 1.75 (relaxed leading)

### UI Elements
- **Borders**: 2px dashed (gray-300 light / gray-700 dark)
- **Border Radius**: Rounded regular (rounded-lg)
- **Hover Effects**: Shadow expansion and color transitions
- **Navigation**: Dashed top and bottom borders

## Deployment

### Vercel (Recommended)
1. Create account at vercel.com
2. Import GitHub repository
3. Configure environment (Next.js auto-detected)
4. Deploy with one click
5. Custom domain support available

### Alternative Hosting
The build outputs to `.next/` directory:
```bash
npm run build  # Creates production build
npm start      # Runs production server
```

## Project Contents - What to Personalize

### Placeholder Sections
- `[Project Name 1-3]` - Replace with your actual project names
- `[One-line description...]` - Add brief project descriptions
- `[your-github-url]` - Your GitHub profile URL
- `[your-linkedin-url]` - Your LinkedIn profile URL
- `[your-email@example.com]` - Your contact email

### Vercel Deployment Links
Add URLs to your 3 deployed Vercel projects in the ProjectCard components.

### Social Links
Add your actual GitHub, LinkedIn, and email in the SocialLinks component.

## Technical Stack
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3.3
- **Language**: TypeScript 5
- **Linting**: ESLint 8
- **Package Manager**: npm

## Performance Optimizations
- Server-side rendering with Next.js
- CSS Tailwind purging in production
- Image optimization ready
- Fast refresh during development
- Optimized bundle size

## Accessibility Features
- Semantic HTML structure
- ARIA labels on interactive elements
- Dark mode respects system preferences with localStorage fallback
- Keyboard navigation support
- Sufficient color contrast

## Browser Support
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome mobile)

## Notes
- No external portfolio template required
- Fully customizable and flexible
- Can add more projects by extending the ProjectCard components
- Dark mode persists across sessions
- Responsive design works on all screen sizes
- Ready to deploy immediately after customization

## Next Steps
1. Install dependencies: `npm install`
2. Customize content in `app/page.tsx`
3. Update social links and project information
4. Test locally: `npm run dev`
5. Build for production: `npm run build`
6. Deploy to Vercel

---
Created with Next.js • Tailwind CSS • TypeScript
