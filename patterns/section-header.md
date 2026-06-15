# Section header

## Use when

A page section needs a repeatable intro block: eyebrow, title, optional deck, optional action.

## Anatomy

```html
<header class="section-header">
  <div class="eyebrow-row">...</div>
  <h2 class="type-section-title">Section title</h2>
  <p class="type-intro">Short explanatory deck.</p>
</header>
```

## Tokens

- Brand/display title: `type-section-title`
- Tool title: `.tool-heading` or `.tool-subheading`
- Deck: `type-intro` on brand pages, `.tool-body .tool-muted` in tool mode
- Spacing: `spacing.stackGap` between header and content

## Motion

- Brand/display may use masked-rise headline reveal: `motion.headlineReveal` with `motion.stagger.header`.
- Tool mode: no scroll-triggered reveal. Use micro hover/focus only.

## Accessibility

- Exactly one semantic heading level per section.
- Keep optional action links keyboard-focusable with visible focus states.

## Do / don’t

- Do make the section title explain the section’s job.
- Don’t use vague manifesto copy in tool or docs surfaces.
- Don’t stack multiple competing accent lines in the header.
