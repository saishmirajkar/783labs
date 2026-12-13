---
name: NF CSS scoping — @media blocks not auto-scoped
description: The scopeCSS helper scopes regular selectors but NOT selectors inside @media blocks — must add #nf-page manually to those.
---

## Rule
When scoping NF CSS with `#nf-page`, selectors inside `@media(...)` blocks are NOT automatically prefixed by the scopeCSS helper. They must be manually written as `#nf-page .selector { ... }` inside the @media rule.

**Why:** The scopeCSS function recurses into @media blocks but the recursive call only handles nested @media — it does not prefix plain selectors inside the block. Any responsive rules from the original NF standalone source must be manually corrected after scoping.

**How to apply:** When embedding NF content, after running scopeCSS, open the `<style id="nf-styles">` block, find every `@media` rule, and ensure all selectors inside have the `#nf-page` prefix.
