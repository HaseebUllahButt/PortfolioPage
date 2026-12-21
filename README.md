# Haseeb’s portfolio

[View the portfolio](https://portfolio-page-beta-seven.vercel.app/) · [GitHub](https://github.com/HaseebUllahButt)

I built this site to share my projects on one page. It looks like a notepad, with dashed borders, short comments and a light or dark theme.

![Portfolio home page with a short welcome and project cards](docs/preview.png)

## Try it

Select **projects** to see Maps, Rethinking Prosperity and Luna. Switch the theme and reload the page to check your saved preference.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` before you deploy to Vercel.

## Edit the page

- Update project names, links and contact details in [app/page.tsx](app/page.tsx).
- Change the layout of each card in [ProjectCard.tsx](components/ProjectCard.tsx).
- Adjust the paper colors and borders in [globals.css](app/globals.css).
