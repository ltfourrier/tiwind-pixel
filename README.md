# Tiwind Pixel

React implementation of the **Tiwind Pixel** design system: flat grey surfaces, one black hairline, one blue accent, Inter from 12 to 20 pixels.

The design itself lives in the "Tiwind Pixel" design artifact (tokens, component guidelines and
the Penpot library). This repository turns it into code.

| Path                                 | What                                                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| [`packages/pixel`](packages/pixel)   | `@tiwind/pixel`: the React components, their stylesheet and the design tokens                                                      |
| [`apps/playground`](apps/playground) | A client-side app with a page per component (our Storybook) and an example app, labelled as such, that shows them working together |

## Getting started

Requirements: Node 26 (see `.node-version`) and pnpm, at the version pinned in
`package.json` (`corepack enable` or `npm i -g pnpm@12`).

```sh
pnpm install
pnpm dev          # playground on http://localhost:5173, with HMR on the component sources
pnpm check        # everything CI runs: lint, typecheck, test, build
```

| Script                      | Does                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------ |
| `pnpm dev`                  | Starts the playground. It reads `@tiwind/pixel` from source, so no package build is needed.      |
| `pnpm lint` / `pnpm format` | Biome: lint and format check / fix everything.                                                   |
| `pnpm typecheck`            | TypeScript 7 (`tsc`) in every package.                                                           |
| `pnpm test`                 | Vitest and Testing Library in `@tiwind/pixel`.                                                   |
| `pnpm build`                | tsdown builds `@tiwind/pixel` (ESM, types, CSS; checked by publint), Vite builds the playground. |

## Using `@tiwind/pixel`

```tsx
import { useState } from 'react';
import '@tiwind/pixel/styles.css';
import { AppBar, Sidebar, SidebarItem, SidebarSection } from '@tiwind/pixel';

export function App() {
  const [open, setOpen] = useState(true);
  return (
    <div className="tp-app">
      <AppBar title="Mail" menuOpen={open} onMenuToggle={setOpen} menuControls="nav" />
      <Sidebar id="nav" open={open}>
        <SidebarSection title="Mailboxes">
          <SidebarItem label="Inbox" icon="inbox" count={12} selected />
        </SidebarSection>
      </Sidebar>
    </div>
  );
}
```

- The stylesheet puts every rule in the `tiwind` cascade layer, so the app's own unlayered CSS
  always wins without specificity fights.
- Tokens are CSS custom properties named as in the design (`var(--PrimaryAccentColor)`,
  `var(--space-8)`). `token('PrimaryAccentColor')` and `designTokens` expose them to TypeScript,
  and `@tiwind/pixel/tokens.json` is the raw file.
- Type styles are classes: `tp-screen-title`, `tp-section-title`, `tp-app-title`, `tp-control`,
  `tp-body` and `tp-code`. Put `tp-app` on the root element for the page defaults.
- Inter is not bundled: load it in the app (the playground uses `@fontsource/inter`).

## Working on the repository

- `main` is protected: every change goes through a pull request with green checks and a review.
- CI runs on Forgejo Actions ([`.forgejo/workflows/ci.yml`](.forgejo/workflows/ci.yml)): `lint`,
  `typecheck`, `test` and `build` are separate jobs, so each can be a required status check.
- Releases: bump `packages/pixel/package.json`, merge, then push a `v<version>` tag.
  [`release.yml`](.forgejo/workflows/release.yml) publishes the package to this Forgejo's npm
  registry (it needs a `PACKAGES_TOKEN` secret with the `write:package` scope).
- Dependency versions shared by several packages live in the `catalog` of `pnpm-workspace.yaml`.
- When the design changes, update `packages/pixel/src/tokens.json` and `styles/tokens.css` together:
  a test fails if they drift apart.
