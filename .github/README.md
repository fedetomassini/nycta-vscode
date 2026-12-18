# Nycta Themes

<img src="https://raw.githubusercontent.com/fedetomassini/nycta-vscode/main/assets/icon.png?v=1.1.0" alt="Nycta's lavender moth with a crescent moon between its wings" width="112" height="112">

Nycta Themes includes four color themes for Visual Studio Code. Choose a dark or light palette, then decide whether you want visible dividers between tabs, editor groups, sidebars and panels.

**[Open Nycta Playground](https://fedetomassini.github.io/nycta-vscode/)** · [Install in VS Code](https://marketplace.visualstudio.com/items?itemName=fedetomassini.nycta-dark)

| Theme in VS Code | Editor background | Layout dividers |
| --- | --- | --- |
| **Nycta Dark** | Near-black `#080808` | Visible |
| **Nycta Dark Borderless** | Near-black `#080808` | Hidden |
| **Nycta Light** | Warm paper `#FBF9F6` | Visible |
| **Nycta Light Borderless** | Warm paper `#FBF9F6` | Hidden |

**Borderless** also removes outlines around connected tabs and floating panels in VS Code’s modern UI. Syntax colors, terminal colors, keyboard focus indicators and diagnostic highlights stay the same as in the matching standard theme.

## Preview and customize

1. Open the [playground](https://fedetomassini.github.io/nycta-vscode/) and compare the four themes using TypeScript, JavaScript, Python, PHP, Rust, Go, CSS or JSON.
2. Select a color in **Palette** or enter a hex value. **Restore** resets one color; **Reset** clears edits for the selected theme.
3. Choose **View settings.json → Copy JSON** before reloading the page. Edits only last for the current session.
4. With Nycta installed, run **Preferences: Open User Settings (JSON)** in VS Code. Merge the copied keys into your existing settings and save. The snippet selects the previewed theme and scopes your color changes to it.

## Install and choose a theme

1. Install [Nycta Themes from the Marketplace](https://marketplace.visualstudio.com/items?itemName=fedetomassini.nycta-dark) in **VS Code 1.85 or later**.
2. Open the Command Palette and run **Preferences: Color Theme**.
3. Type `Nycta`, use the arrow keys to preview each theme, and press **Enter** to select one.

**Already using Nycta?** Update to **1.2.2 or later** to get both Borderless options. Updating keeps your current theme selected. To hide dividers, choose the corresponding Borderless theme.

**Offline installation:** Download the `.vsix` from the [latest GitHub release](https://github.com/fedetomassini/nycta-vscode/releases/latest) and run **Extensions: Install from VSIX…**. The filename starts with `nycta-dark-` because the extension retains its original ID, `fedetomassini.nycta-dark`. One package installs all four themes.

## Follow your system appearance

Set your preferred dark and light themes in `settings.json`. Choose one theme for each mode:

| Setting | With dividers | Without dividers |
| --- | --- | --- |
| `workbench.preferredDarkColorTheme` | `Nycta Dark` | `Nycta Dark Borderless` |
| `workbench.preferredLightColorTheme` | `Nycta Light` | `Nycta Light Borderless` |

For example, to switch between the two standard themes:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Nycta Dark",
  "workbench.preferredLightColorTheme": "Nycta Light"
}
```

## Syntax and terminal colors

Nycta Dark uses muted accents for syntax and nested brackets, with a softer white for bright terminal output. Nycta Light uses darker inks against the paper background. Each column applies to both the standard and Borderless themes.

| Syntax | Nycta Dark | Nycta Light |
| --- | --- | --- |
| Keywords | `#CA8CA8` | `#A02E68` |
| Functions and methods | `#90A4CF` | `#37569A` |
| Types and classes | `#978FCA` | `#5F439C` |
| Strings | `#88B794` | `#28603D` |
| Numbers and constants | `#86B5BF` | `#006670` |
| Properties | `#CBA58F` | `#85421F` |
| Comments | `#7D7D7D` | `#625D6B` |

All four themes include TextMate rules, semantic token colors, a matching ANSI palette for the integrated terminal, and Git decorations. Exact syntax highlighting depends on the language extension.

## Preview or build from source

With **Node.js 22 or later**, run `npm run build` from the repository root. In VS Code, start **Preview Nycta** from **Run and Debug**, then select a theme in the new window. Run `npm run package` to build all four themes into one `.vsix`. Node.js is not needed to use the installed themes.

[Changelog](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CHANGELOG.md) · [Contributing](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CONTRIBUTING.md) · [MIT license](https://github.com/fedetomassini/nycta-vscode/blob/main/LICENSE)
