# Notes for coding agents

- Source of truth for the design: the Tiwind Pixel design system (guidelines, `tokens.json`,
  component guidelines). It lives outside this repository; follow it for tokens, spacing and
  behaviour, and do not invent styling. `packages/pixel/src/tokens.json` is its token file.
- pnpm workspace: `packages/pixel` (`@tiwind/pixel`) and `apps/playground`. Run `pnpm check` before
  opening a pull request. Never push to `main`; open a pull request.
- Components: one file per component in `packages/pixel/src/components`, exported from
  `src/index.ts`, styled in `src/styles/*.css` with `tp-` classes and token custom properties.
  `isolatedDeclarations` is on, so exported functions need explicit return types.
- Every new component gets tests in `packages/pixel/test` and a page in
  `apps/playground/src/pages/components/registry.tsx`.
- The playground's example app (`/example`, `apps/playground/src/pages/app`) is a labelled demo
  with fake data. Keep it inside `ExampleScreen` so it is never mistaken for real functionality.
- Lint and format with Biome (`pnpm format`), not ESLint or Prettier.
