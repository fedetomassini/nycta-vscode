# Nycta Themes

<img src="https://raw.githubusercontent.com/fedetomassini/nycta-vscode/main/assets/icon.png?v=1.1.0" alt="Nycta's lavender moth with a crescent moon between its wings" width="112" height="112">

Nycta Themes includes two color themes for Visual Studio Code. **Nycta Dark** uses a near-black (`#080808`) editor and terminal. **Nycta Light** pairs a warm paper (`#FBF9F6`) editor with a pale lavender-gray sidebar. Both use the same syntax roles, with deeper inks in the light variant.

## Reading the palette

In a function signature, the name reads blue and the types lavender. Inside the function, pink keywords mark the control flow, green strings stand apart from gray variables, and italic comments recede into the background.

| Syntax | Nycta Dark | Nycta Light |
| --- | --- | --- |
| Keywords | `#E896BD` | `#A02E68` |
| Functions and methods | `#9EB5EF` | `#37569A` |
| Types and classes | `#9B96E8` | `#5F439C` |
| Strings | `#94D7A2` | `#28603D` |
| Numbers and constants | `#91DCE7` | `#006670` |
| Properties | `#EFB9A0` | `#85421F` |
| Comments | `#7D7D7D` | `#625D6B` |

The theme defines both TextMate rules and semantic token colors. The exact highlighting depends on the language extension. Outside the editor, the integrated terminal has a matching ANSI palette, and Git additions, deletions, and modifications use green, red, and peach.

## Install and select the theme

Nycta Themes requires **VS Code 1.85 or later**. To install a packaged version:

1. Download the `.vsix` attached to a [Nycta release](https://github.com/fedetomassini/nycta-vscode/releases), or build it locally using the command below.
2. Open the Command Palette and run **Extensions: Install from VSIX…**. Select the downloaded file.
3. Run **Preferences: Color Theme** and choose **Nycta Dark** or **Nycta Light**.

To select it from `settings.json` instead:

```json
{
  "workbench.colorTheme": "Nycta Dark"
}
```

## Preview or build from source

Open the repository in VS Code and press **F5**. Select either variant in the new Extension Development Host window to preview local changes.

To build an installable `.vsix`, run `npm run package` from the repository root with **Node.js 22 or later**. Node.js is only needed for packaging; the installed extension is a static color theme.

The theme is generated from `themes/source/`, where the shared TextMate scopes live next to the values for each variant. Run `npm run build` after editing a source file; `npm run package` does this automatically.

[Changelog](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CHANGELOG.md) · [Contributing](https://github.com/fedetomassini/nycta-vscode/blob/main/.github/CONTRIBUTING.md) · [MIT license](https://github.com/fedetomassini/nycta-vscode/blob/main/LICENSE)
