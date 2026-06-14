# Tool card

## Use when

A dashboard, internal app, operator UI, docs panel, or agent-generated workspace needs a calm container.

## Anatomy

```html
<section class="tool-card">
  <span class="tool-eyebrow">Brief</span>
  <h2 class="tool-subheading">Generate campaign copy</h2>
  <p class="tool-body tool-muted">Start with a brief. Compare outputs and audition the strongest lines.</p>
</section>
```

## Tokens/classes

- Root: `.tool-surface`
- Card: `.tool-card`
- Heading: `.tool-heading`, `.tool-subheading`
- Muted copy: `.tool-muted`
- Variables: `tokens/modes/tool.json → cssVariables`

## Rules

- Sentence case by default.
- One accent in the view, usually red/orange.
- Rounded 14px cards, subtle line, warm dark panel.
- Empty states explain the workflow, not a vibe.

## Don't

- Don't use poster-sized uppercase type.
- Don't mix orange, pink, and lime in one working view.
- Don't place dense body copy on accent fields.
