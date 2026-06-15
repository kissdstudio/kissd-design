# Card hover

## Use when

A brand/display card needs a subtle interactive lift without becoming SaaS-card sludge.

## Anatomy

- Resting border: grey / 15
- Hover border: section accent / 40
- Optional top accent bar draw
- Fill overlay: accent / 10
- Content lift: `translateY(-4px)`

## Tokens

- Border: `borders.hairline`, `borders.hoverAccent`
- Duration: `motion.duration.base`
- Easing: `motion.easeCss`
- Radius: `radii.card`
- Padding: `spacing.cardPad`

## Accessibility

- Hover state must have an equivalent focus-visible state.
- Cards that navigate should be links, not divs with click handlers.

## Do / don’t

- Do keep the fill subtle.
- Do choose the accent by meaning.
- Don’t use three accent colors in a card grid.
- Don’t use this for tool dashboards; use `.tool-card` and calmer hover states.
