# Contributing to Nycta

For a color or contrast problem, open a **Theme bug** issue. For a new
highlighting rule or palette change, use **Theme suggestion**. Check existing
issues first so examples of the same problem stay together.

## Preview a change

1. Open the repository in VS Code and edit the files in `themes/source/`.
   `scopes.json` holds the TextMate scopes shared by every variant;
   `nycta-dark.json` and `nycta-light.json` hold each variant's colors.
   The shared layout border list in `scripts/build.mjs` defines the Borderless
   overrides. Run `npm run build` to regenerate all four theme files in `themes/`.
2. From **Run and Debug**, launch **Preview Nycta**. In the new Extension
   Development Host, run **Preferences: Color Theme** and select the variant
   you edited. Alternatively, run `code --new-window --extensionDevelopmentPath=. .`
   from the repository root. After further edits, rebuild and run
   **Developer: Reload Window** in the preview window.
3. Try the affected UI state or code snippet with custom color overrides disabled.
   For syntax changes, use **Developer: Inspect Editor Tokens and Scopes** on the
   affected text to see which semantic token or TextMate scope supplies its color.
4. For palette changes, check a file with strings, numbers and nested brackets,
   as well as terminal output and Git decorations. Update the README palette
   table if a listed color changes.
5. For Borderless changes, compare a standard theme with its Borderless variant
   in the same window. Check adjacent tabs, editor splits and panels, including
   connected tabs when the modern UI is enabled. Keyboard focus should remain visible.
6. Run `npm run package` with Node.js 22 or newer to check that the VSIX builds.

## Theme playground

Run `npm run build` at the repository root to refresh the theme files. With
Node.js 22.12 or newer, run `npm ci --prefix web` and `npm --prefix web run dev`.
The playground uses Shiki to highlight the samples in `web/samples.ts` at build
time. Restart the preview after changing the samples or themes.

`npm --prefix web run typecheck` checks TypeScript without emitting files.
`npm --prefix web run build` compiles the static site into `web/dist/`. Serve that
directory over HTTP. The playground is separate from the VSIX.

### Deploy to GitHub Pages

In **Settings → Pages**, set **Source** to **GitHub Actions**. Once the workflow
is on `main`, open **Actions → Deploy Nycta Playground → Run workflow** and
choose `main`. This builds the site from the repository and publishes only
`web/dist/` to https://fedetomassini.github.io/nycta-vscode/. Run it again
after theme or playground changes. Marketplace uploads are separate.

## Open a pull request

Describe the readability problem and what changed. For visual changes, include
before-and-after screenshots of the same snippet or UI state, using sample code.
Use a descriptive PR title, such as `fix: distinguish inactive line numbers`.
Leave version bumps and release notes to the release workflow.
