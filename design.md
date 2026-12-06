# Design — AGRI-VERSE

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page — extend or amend this file when the
system needs to grow.

## Genre
editorial

## Macrostructure family
- App pages: Workbench (dashboard with feature cards)
- Marketing pages: Bento Grid (landing/acquisition surface — added 2026-08-15)

## Theme
- `--color-paper`   oklch(96% 0.02 145)
- `--color-paper-2` oklch(93% 0.03 145)
- `--color-ink`     oklch(25% 0.08 145)
- `--color-ink-2`   oklch(45% 0.06 145)
- `--color-rule`    oklch(85% 0.04 145)
- `--color-accent`  oklch(55% 0.18 145)
- `--color-focus`   oklch(50% 0.2 200)

## Typography
- Display: "Inter", system-ui, sans-serif, weight 700, style normal
- Body:    "Inter", system-ui, sans-serif, weight 400
- Mono:    "JetBrains Mono", ui-monospace, monospace, weight 400
- Display tracking: -0.02em
- Type scale anchor: --text-display = clamp(1.5rem, 4vw, 2.25rem)

## Spacing
4-point named scale. The values are in `tokens.css`. Pages must use named
tokens (`var(--space-md)`), never raw values.

## Motion
- Easings: cubic-bezier(0.16, 1, 0.3, 1) named `--ease-out`
- Reveal pattern: fade only
- Reduced-motion fallback: opacity-only, ≤ 150 ms
- **Marketing-page allowance (added 2026-08-15):** fade + 16px rise on entrance
  and on scroll-into-view (once per element, not on every scroll pass), plus
  a 4px hover lift on cards/buttons. Same `--ease-out` curve, same
  `--dur-short` / `--dur-medium` tokens as everywhere else — no new easing
  or duration values. Still transform/opacity only. Still collapses to the
  global opacity-only ≤ 150 ms fallback under `prefers-reduced-motion`.
  Implemented via Framer Motion in `src/motion/variants.js`; dashboard/tool
  pages stay on the plain CSS fade-only stance above — this allowance is
  scoped to marketing pages only.

## Microinteractions stance
- silent success
- hover delay 800 ms · focus delay 0 ms
- reduced motion support

## CTA voice
- Primary CTA: filled green button, rounded-lg, padding 0.75rem 1.5rem
- Secondary CTA: outline green button, rounded-lg, padding 0.75rem 1.5rem

## Per-page allowances
- Dashboard pages MUST NOT use enrichment — function carries the page
- Feature pages: typography only
- Marketing pages: one hero enrichment archetype allowed (H9 custom
  illustration, locked-token SVG only — no stock art, no off-brand assets),
  plus the motion allowance above. Proof sections must use real, verifiable
  claims only — no invented metrics, user counts, or testimonials; use a
  clearly-labelled placeholder until real ones exist (see slop-test gate 46
  equivalent: honest copy over fabricated social proof)

## What pages MUST share
- The wordmark / logotype
- The accent colour and its placement (≤ 5 % per viewport)
- The display + body fonts
- The CTA voice (button shape, border-radius, padding rhythm)

## What pages MAY differ on
- Macrostructure within the page-type family
- Hero archetype (within the family's allowance)

## Exports

### tokens.css
```css
:root {
  --color-paper:      oklch(96% 0.02 145);
  --color-paper-2:    oklch(93% 0.03 145);
  --color-ink:        oklch(25% 0.08 145);
  --color-ink-2:      oklch(45% 0.06 145);
  --color-rule:       oklch(85% 0.04 145);
  --color-accent:     oklch(55% 0.18 145);
  --color-accent-ink: oklch(98% 0.01 145);
  --color-focus:      oklch(50% 0.2 200);

  --font-display: "Inter", system-ui, sans-serif;
  --font-body:    "Inter", system-ui, sans-serif;
  --font-mono:    "JetBrains Mono", ui-monospace, monospace;

  --space-3xs: 0.25rem;  --space-2xs: 0.5rem;  --space-xs: 0.75rem;
  --space-sm:  1rem;     --space-md:  1.5rem;  --space-lg: 2rem;
  --space-xl:  3rem;     --space-2xl: 4.5rem;  --space-3xl: 7rem;

  --text-xs: 0.75rem;  --text-sm: 0.875rem; --text-md: 1.125rem;
  --text-lg: 1.375rem; --text-xl: 1.75rem;  --text-2xl: 2.25rem;

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-short: 220ms;
  --radius-card: 12px; --radius-pill: 9999px; --radius-input: 8px;
}
```