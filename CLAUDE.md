# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Personal portfolio site for Khat — single-page, dark-themed developer portfolio.
Stack: **React 19 + TypeScript + Vite 8**. Plain CSS (no Tailwind, no CSS-in-JS, no UI libraries). Zero runtime dependencies beyond `react` and `react-dom` — keep it that way unless explicitly asked.

## Commands

```bash
npm run dev        # start dev server (Vite)
npm run build      # type-check (tsc -b) + production build → dist/
npm run lint       # ESLint
npm run preview    # preview production build
```

Always run `npm run build` after changes — it type-checks the whole project. There are no tests.

## Architecture

```
index.html                  fonts (Sora / Inter / JetBrains Mono via Google Fonts), meta
src/
  main.tsx                  entry, renders <App /> in StrictMode
  App.tsx                   layout: Header → main (Hero, About, Skills, Projects, Contact) → Footer
  data.ts                   ALL site content lives here (profile, nav, stats, skills, projects, testimonial)
  index.css                 the ONLY stylesheet — tokens, components, animations, responsive, reduced-motion
  hooks/useReveal.ts        IntersectionObserver scroll-reveal hook (adds .visible to .reveal elements)
  components/
    Icon.tsx                inline SVG icon set (add new icons to the `paths` map)
    Header.tsx  Hero.tsx  About.tsx  Skills.tsx  Projects.tsx  Contact.tsx  Footer.tsx
```

## Conventions

- **Content changes go in `src/data.ts`**, never hardcoded in components. Components render whatever `data.ts` provides.
- **All styles go in `src/index.css`**, appended under the matching `/* === Section === */` banner comment. Do not create per-component CSS files or reintroduce `App.css`.
- **Theming via CSS variables** defined in `:root` (`--bg`, `--card`, `--border`, `--text`, `--muted`, `--accent`, `--gradient`, `--radius`, `--ease`, font vars). Never hardcode colors, radii, or easing in component styles — use the variables. `color-mix(in srgb, ...)` is the pattern for tints/alphas.
- **Class naming: BEM-ish** — `block__element` and `block--modifier` (e.g. `.project-card__title`, `.btn--primary`).
- **Icons**: use the `<Icon name="..." />` component. New icons are stroke-based, 24×24 viewBox, added to `paths` in `Icon.tsx`. No icon libraries.
- **Animations**:
  - Scroll reveals: give a section ref via `useReveal`, mark children with `className="reveal"`, stagger with inline `transitionDelay`.
  - Keyframe/looping animations live in `index.css`.
  - Any new animation must be neutralized in the `prefers-reduced-motion` block at the bottom of `index.css`.
- **Responsive**: three breakpoints — 960px, 760px (mobile nav switch), 620px. Add responsive rules to the existing media-query blocks, not scattered inline.
- **Navigation** is anchor-based (`#home`, `#about`, `#skills`, `#projects`, `#contact`). New sections need: an `id`, `scroll-margin-top` (inherited from `.section`), and an entry in `navLinks` in `data.ts`.
- TypeScript strict; typed data shapes (`Skill`, `Project`) are exported from `data.ts` — extend those interfaces rather than using `any`.

## Git

Conventional Commits: `feat(scope):`, `fix:`, `style:`, `chore:`, `docs:`. One logical change per commit. Scope = the section/component touched (e.g. `feat(projects): ...`).

## Gotchas

- The contact form is client-side only (`handleSubmit` just sets state). Wiring it to a backend/Formspree/EmailJS is a known TODO — don't fake a submission success against a real endpoint.
- The hero photo is a placeholder `div`; the swap-in pattern is documented in `Hero.tsx` comments and README.
- `resumeUrl` in `data.ts` is `'#'` until a real CV link is added.