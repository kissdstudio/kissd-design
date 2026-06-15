# Stat card

## Use when

A number proves scale, traction, or impact and deserves a visual moment.

## Anatomy

- Eyebrow label
- Large number
- Short context line
- Optional underline draw

## Tokens

- Number: `type-stat-display`
- Label: `type-eyebrow` or `type-caption`
- Duration: `motion.statCounter.duration`
- Underline delay: `motion.statCounter.underlineDelay`

## Rules

- One stat should dominate. Secondary stats stay quieter.
- Accent by meaning: red for brand/work, magenta for people/creator, lime only for live/action state.
- Always include context; naked numbers are decoration.

## Accessibility

- Animated count-up must render the final number in text.
- Respect reduced motion by skipping the count animation.

## Don’t

- Don’t use fake precision.
- Don’t make every number neon.
- Don’t put body-size stat context on low-contrast accent fields.
