# code4ct-new
Code4ct with React, tailwindcss, better practices and better looking

## Running it

```
pnpm install
pnpm dev      # local dev server
pnpm build    # production build in dist/
```

Pushing to `main` builds the site and deploys it to GitHub Pages
(see `.github/workflows/deploy.yml`).

## Layout

- `src/pages` - Home, About, Courses, Cart, Portfolio, Contact
- `src/cart.js` - the cart, saved in localStorage
- `src/components` - navbar, footer and the sections shared between pages
- `src/data/courses.js` - the course list shown on the Courses page
- `public/images` - all images
