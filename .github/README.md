# Nycta Themes

<img src="https://raw.githubusercontent.com/fedetomassini/nycta-vscode/main/assets/icon.png?v=1.1.0" alt="Nycta's lavender moth with a crescent moon between its wings" width="112" height="112">

Nycta Themes includes two palettes for Visual Studio Code. **Nycta Dark** uses a near-black (`#080808`) editor and terminal. **Nycta Light** pairs a warm paper (`#FBF9F6`) editor with a pale lavender-gray sidebar. Choose **Nycta Dark Borderless** or **Nycta Light Borderless** for the same colors without dividers between tabs, editor groups, sidebars and panels. Focus indicators and diagnostic highlights are preserved.

## Reading the palette

In both variants, functions are blue, types are violet, and numbers are cyan. Nycta Dark uses muted accents for syntax and nested brackets, with a softer white for bright terminal output. Nycta Light uses darker inks against the paper background.

| Syntax | Nycta Dark | Nycta Light |
| --- | --- | --- |
| Keywords | `#CA8CA8` | `#A02E68` |
| Functions and methods | `#90A4CF` | `#37569A` |
| Types and classes | `#978FCA` | `#5F439C` |
| Strings | `#88B794` | `#28603D` |
| Numbers and constants | `#86B5BF` | `#006670` |
| Properties | `#CBA58F` | `#85421F` |
| Comments | `#7D7D7D` | `#625D6B` |

The theme defines both TextMate rules and semantic token colors. The exact highlighting depends on the language extension. Outside the editor, the integrated terminal has a matching ANSI palette, and Git additions, deletions, and modifications use green, red, and peach.

## Install and select the theme

In **VS Code 1.85 or later**, install [Nycta Themes from the Marketplace](https://marketplace.visualstudio.com/items?itemName=fedetomassini.nycta-dark). Then run **Preferences: Color Theme**, search for **Nycta**, and select a theme. If you already have the extension formerly named Nycta Dark, update it in place; the extension ID and your theme selection stay the same.

For an offline installation, download the `.vsix` attached to a [Nycta release](https://github.com/fedetomassini/nycta-vscode/releases) and run **Extensions: Install from VSIX…**. The `nycta-dark-` filename is the extension ID's original name; the package includes all four themes. To remove outlines around connected tabs and floating panels in the modern UI, select a Borderless theme in your current window.

To use Borderless and follow your system appearance automatically, set both preferred themes in `settings.json`:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Nycta Dark Borderless",
  "workbench.preferredLightColorTheme": "Nycta Light Borderless"
}
```

## Preview or build from source

With **Node.js 22 or later**, run `npm run build` from the repository root. In VS Code, start **Preview Nycta** from **Run and Debug**, then select a theme in the new window. Run `npm run package` to build all four themes into one `.vsix`. Node.js is not needed to use the installed themes.

[Changelog](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CHANGELOG.md) · [Contributing](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CONTRIBUTING.md) · [MIT license](https://github.com/fedetomassini/nycta-vscode/blob/main/LICENSE)
