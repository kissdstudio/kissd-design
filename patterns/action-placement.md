# Action placement

## Use when

A card, row, swatch, panel, heading block, or token example needs a small pill control, chip, badge, copy affordance, or metadata label.

## Rule

Pills are controls or metadata zones, not inline punctuation. They must not sit inside a heading/prose/token text run where their internal type gets optically compared against the surrounding text.

## Preferred placements

- Top-right corner of a card for copy/settings/actions.
- Bottom-right corner when the primary content occupies the top-left.
- Dedicated right-side action column in rows/lists.
- Separate metadata row above or below the title, not embedded in it.
- Tool-mode action row below form controls.

## Avoid

```html
<h3>Alpha scale <span class="type-tag-pill">web only</span></h3>
<p>#FA4900 <button class="pill">Copy</button></p>
```

Both create sloppy optical alignment: the pill’s text baseline, padding, and border compete with adjacent typography.

## Do

```html
<div class="card">
  <div class="card-copy">...</div>
  <button class="copy-token">Copy</button>
</div>
```

```html
<h3>Alpha scale</h3>
<p class="type-caption section-context">Web only</p>
```

## Accessibility

- Copy/actions are real buttons.
- Corner controls remain keyboard-focusable with visible focus state.
- Metadata labels use readable contrast and should not be the only indicator of meaning.
