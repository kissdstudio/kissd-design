# Action placement

## Use when

A card, row, swatch, panel, heading block, or token example needs a small pill control, chip, badge, copy affordance, or metadata label.

## Rule

Pills are controls or metadata zones, not inline punctuation. They must not sit inside a heading/prose/token text run where their internal type gets optically compared against the surrounding text.

**Pills never go inside small tiles or grid cells** (swatches, logo cards, thumbnails) — at tile size a text pill ends up sitting on top of the content. Small containers get a compact icon-only affordance (~26px, with an aria-label). The full-text pill action lives in open space: below the grid, in a side rail, or in a dedicated action row. If every tile repeats the same action, collapse it into one action below the grid (e.g. one "download pack" button instead of a pill per tile).

## Preferred placements

- Compact icon-only affordance in a tile corner for per-item copy/download.
- One consolidated action below a grid when every tile repeats the same action.
- Dedicated right-side action column in rows/lists.
- Separate metadata row above or below the title, not embedded in it.
- Tool-mode action row below form controls.

## Avoid

```html
<h3>Alpha scale <span class="type-tag-pill">web only</span></h3>
<p>#FA4900 <button class="pill">Copy</button></p>
<div class="tile"><img src="logo.png" /><button class="pill">Download</button></div>
```

The first two create sloppy optical alignment: the pill’s text baseline, padding, and border compete with adjacent typography. The third puts a text pill inside a small tile, where it covers the artwork.

## Do

```html
<div class="card">
  <div class="card-copy">...</div>
  <button class="copy-token" aria-label="Copy hex"><svg><!-- icon --></svg></button>
</div>
<a class="pack-button" href="/logo/pack.zip" download>Download the logo pack (.zip)</a>
```

```html
<h3>Alpha scale</h3>
<p class="type-caption section-context">Web only</p>
```

## Accessibility

- Copy/actions are real buttons.
- Corner controls remain keyboard-focusable with visible focus state.
- Metadata labels use readable contrast and should not be the only indicator of meaning.
