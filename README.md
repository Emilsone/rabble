# Rabble

NFT marketplace landing page built with Astro and plain CSS.

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Structure

```
public/
  images/            artwork (nfts, collections, creators, trending, banner)
  favicon.svg
src/
  components/        one component per page section, plus small shared pieces
  data/              all content (cards, creators, trending, nav, footer)
  layouts/           BaseLayout.astro (head, fonts, global CSS, scripts)
  pages/             index.astro
  scripts/           client-side behaviour, one module per feature
  styles/global.css  every style in the project
```

## Features

- Sticky header with blur on scroll and a mobile menu
- Connect wallet via any injected Web3 wallet (MetaMask etc.)
- Animated stat counters, scroll-reveal sections, floating hero cards
- Creator rows that scroll continuously and pause on hover
- Trending tabs (1hr / 6hr / 24hr / 7d) that swap the table data
- Newsletter form with email validation and toast feedback
- Respects `prefers-reduced-motion`

Content lives in `src/data/`, so text and images can be changed without touching components.
