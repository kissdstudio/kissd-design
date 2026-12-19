# Tool form

## Use when

A KISSD tool needs inputs, selects, textareas, file uploads, chips, or action buttons.

## Anatomy

```html
<label class="tool-label" for="brief">Brief</label>
<textarea id="brief" class="tool-input" placeholder="Paste the working brief..."></textarea>
<button class="tool-button-primary">Generate</button>
```

## Tokens/classes

- Label: `.tool-label`
- Input/select/textarea/file: `.tool-input`
- Primary action: `.tool-button-primary`
- Secondary action: `.tool-button-secondary`
- Chip: `.tool-chip`; selected state: `.tool-chip-active` or `aria-pressed="true"`

## Rules

- Controls share 42px height, 10px radius, and focus ring.
- Native file inputs must use the generated `::file-selector-button` styling.
- Selects use the generated chevron treatment.
- Primary action: one per view.

## Accessibility

- Every input has a visible label.
- Focus state uses orange border + soft ring.
- The default primary button label (off-white on red, 3.2:1) is below 4.5:1. Where legibility matters, set `data-theme="contrast"`: the label turns black on a lifted orange (7.9:1) and control borders reach 3:1.
- Disabled controls keep text legible and cursor explicit.

## Don’t

- Don’t use cryptic labels.
- Don’t leave native file inputs visually raw.
- Don’t hide the selected chip state in color alone; use `aria-pressed` where applicable.
