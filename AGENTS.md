<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project conventions

- Stack: Next.js (App Router), React, TypeScript strict, CSS Modules with CSS custom properties for design tokens
- Do not use Tailwind or CSS-in-JS
- Server Components by default; add "use client" only when needed
- Small, typed components, each with its own CSS Module; no `any`
- Declare components and functions with `const` arrow functions, not `function` declarations
- Named exports only, except files that Next.js or tooling load through their default export (`page`, `layout`, `not-found`, config files, …)
- Name things for what they are, not where they're used (for example `PartialDate`, not `ResumeDate`)
- Model data so invalid values can't be written: unions, optional fields and non-empty tuples instead of free-form strings checked at runtime
- Prefer event handlers over `useEffect`; use effects only to sync with something outside React (for example a browser API) when no user event is involved
- Colocate hooks and helpers with their only consumer; move them to `src/hooks/` (or `src/lib/`) once a second area uses them
- Keep site copy and data in `src/content/`; pages and components arrange it and own only UI labels (headings, link and button text)
- Comments explain why, not what
- Add unit tests for logic with edge cases (formatting, parsing, calculations), colocated as `name.test.ts`
- Semantic HTML, keyboard accessible, responsive, supports dark mode
- Work one small step at a time: propose a short plan first and wait for confirmation
- Don't add dependencies without asking
- Commit messages: a short subject in the imperative mood, starting with a capitalized verb, with no period at the end and about 50 characters or fewer (for example, "Add header component")
- Add a commit body only when it's needed: leave a blank line after the subject, wrap lines at about 72 characters, and explain what changed and why, not how
