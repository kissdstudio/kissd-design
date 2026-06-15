# Eyebrow row

## Use when

A section needs a compact label, orientation rule, and optional index.

## Anatomy

```html
<div class="eyebrow-row">
  <span class="type-eyebrow">Work</span>
  <span class="rule" aria-hidden="true"></span>
  <span class="type-eyebrow dim">01</span>
</div>
```

## Tokens

- Type: `type-eyebrow`
- Default accent: `semantic.roles.eyebrow.default` → `red`
- Rule: `borders.hairline` at rest, section accent `/40` when active
- Gap: `spacing.gap.inlineLoose`
- Bottom margin: `spacing.eyebrowMarginBottom`

## States

- Brand/display: uppercase eyebrow is allowed.
- Tool mode: prefer `.tool-eyebrow` and use sparingly; do not make every label uppercase.

## Accessibility

- The rule is decorative: `aria-hidden="true"`.
- The index is orientation only; do not rely on it as the only heading.

## Do / don’t

- Do keep it one line when possible.
- Do use the section accent with restraint.
- Don’t make the index compete with the heading.
- Don’t use lime unless the row indicates live/interactive state.
