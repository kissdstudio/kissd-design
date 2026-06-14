# Smart quotes

## Use when

CMS, JSON, Markdown, or agent-authored copy may contain straight quotes but should render with typographer's marks.

## Rule

Editors and agents may type straight quotes. Rendering code should convert to typographer's quotes at the edge.

Canonical reference: `kissd-website src/lib/typography.ts`.

## Requirements

- Convert double and single quotes without breaking apostrophes.
- Run on rendered copy, not source tokens.
- Do not convert code snippets, URLs, command examples, or JSON examples.

## Do / don't

- Do keep token files readable with normal straight quotes where JSON requires them.
- Do render polished marketing copy with typographic quotes.
- Don't mutate source CMS content in place.
- Don't run smart quotes over code blocks.
