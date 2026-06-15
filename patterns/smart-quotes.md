# Smart quotes

## Use when

CMS, JSON, Markdown, or agent-authored copy may contain straight quotes but should render with typographer’s marks.

## Rule

Rendered KISSD copy uses real typographer’s marks. A word apostrophe is the right single quotation mark `’` / `U+2019`, never the straight ASCII inch mark `'` / `U+0027` and never the prime mark `′` / `U+2032`.

Correct:

```text
THAT’S THE WHOLE PALETTE.
```

Wrong:

```text
THAT\u0027S THE WHOLE PALETTE.
THAT\u2032S THE WHOLE PALETTE.
```

Canonical reference: `kissd-website src/lib/typography.ts`.

## Requirements

- Convert straight double quotes to curly double quotes.
- Convert word apostrophes and contractions to `’` / `U+2019` without breaking possessives.
- Run on rendered prose, CMS copy, JSON/Markdown-authored content, and agent-written display headlines.
- Do not convert code snippets, URLs, command examples, or JSON syntax.
- Display typography magnifies bad punctuation. Large uppercase headings must be checked manually or by validation.

## Do / don’t

- Do render polished marketing copy with typographic quotes.
- Do write source prose with curly apostrophes when the file itself is human-facing docs or tokens.
- Don’t use straight apostrophes in rendered headings, cards, labels, or docs copy.
- Don’t mutate source CMS content in place unless that source is explicitly typographic copy.
- Don’t run smart quotes over code blocks.
