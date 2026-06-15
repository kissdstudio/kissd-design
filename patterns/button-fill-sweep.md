# Button fill sweep

## Use when

A brand/display CTA needs a distinctive KISSD motion signature.

## Anatomy

```html
<button class="type-button button-fill-sweep"><span>Start a project</span></button>
```

- Rest: transparent or dark surface with off-white border/text
- Hover/focus: lime fill sweeps bottom-up behind label
- Label stays above fill layer

## Tokens

- Accent: lime only when the button is truly interactive/actionable
- Duration: `motion.duration.base`
- Easing: `motion.easeCss`
- Radius: `radii.pill` for brand CTAs

## Accessibility

- Provide `:focus-visible` equal to hover.
- Keep contrast body-safe: black text on lime fill if the label sits on the fill.
- Respect `prefers-reduced-motion`; fall back to instant fill or border change.

## Don’t

- Don’t use lime for passive decoration.
- Don’t use this as the default control style in tools; use `.tool-button-primary`.
