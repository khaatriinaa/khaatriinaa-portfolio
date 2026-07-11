# Khatrina — Portfolio Template

Dark, modern developer portfolio (React 19 + TypeScript + Vite). Fully responsive with scroll-reveal animations, animated skill bars, floating hero code card, sticky header with active-section highlighting, and a mobile menu.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build (dist/)
```

## Customize (everything lives in `src/data.ts`)

- **Your info** — name, brand, blurb, email, phone, socials, CV link → `site`
- **Nav** — `navLinks`
- **Stats** — `stats` (About section cards)
- **Skills** — `skills` (name, level %, brand color, chip label)
- **Projects** — `projects` (title, description, tags, link, thumbnail gradient)
- **Testimonial** — `testimonial`

## Add your photo

In `src/components/Hero.tsx`, replace the placeholder block with:

```tsx
import photo from '../assets/hero.png'
// ...
<img src={photo} alt="Khat" className="hero__photo" />
```

## Wire up the contact form

The form is client-side only. In `src/components/Contact.tsx` → `handleSubmit`, POST to your backend, Formspree, or EmailJS.

## Theming

All colors, fonts, radii, and easing are CSS variables at the top of `src/index.css` (`:root`). Change `--accent` / `--gradient` to re-skin the whole site.
