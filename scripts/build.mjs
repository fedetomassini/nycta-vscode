import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "themes", "source");
const scopes = JSON.parse(fs.readFileSync(path.join(sourceDir, "scopes.json"), "utf8"));
const scopeNames = new Set(scopes.map((rule) => rule.name));
if (scopeNames.size !== scopes.length) throw new Error("duplicate rule name in scopes.json");

const variants = fs.readdirSync(sourceDir).filter((entry) => entry.endsWith(".json") && entry !== "scopes.json");

if (!variants.length) throw new Error("no theme variants found in themes/source");

// Remove layout dividers only; focus, diagnostics and control outlines convey state.
const layoutBorders = [
  "window.activeBorder", "window.inactiveBorder", "titleBar.border",
  "activityBar.border", "sideBar.border", "sideBarActivityBarTop.border",
  "sideBarSectionHeader.border", "auxiliaryBar.border", "auxiliaryBarSectionHeader.border",
  "editorGroup.border", "editorGroupHeader.border", "editorGroupHeader.tabsBorder",
  "tab.border", "tab.lastPinnedBorder", "editorStickyScroll.border",
  "panel.border", "panelSection.border", "panelSectionHeader.border",
  "terminal.border", "statusBar.border", "statusBar.noFolderBorder",
  "statusBar.debuggingBorder", "diffEditor.border", "notebook.cellBorderColor",
  // Modern UI draws separate outlines around floating surfaces and connected tabs.
  "surface.border", "editor.border", "modernPanel.border",
  "modernActivityBar.border", "modernSideBar.border",
  "panelTitle.connectedTabsBorder", "sideBarTitle.connectedTabsBorder",
];
const borderlessColors = Object.fromEntries(layoutBorders.map((key) => [key, "#00000000"]));

for (const variant of variants) {
  const values = JSON.parse(fs.readFileSync(path.join(sourceDir, variant), "utf8"));
  if (!Object.keys(values.colors).length) throw new Error(`${variant}: colors is empty`);

  const tokenColors = scopes.map((rule) => {
    const settings = values.tokenSettings[rule.name];
    if (!settings) throw new Error(`${variant}: missing tokenSettings["${rule.name}"]`);
    return { name: rule.name, scope: rule.scope, settings };
  });

  const unusedSettings = Object.keys(values.tokenSettings).filter((name) => !scopeNames.has(name));
  if (unusedSettings.length) throw new Error(`${variant}: tokenSettings without a matching scope: ${unusedSettings.join(", ")}`);

  const theme = {
    $schema: values.$schema,
    name: values.name,
    type: values.type,
    semanticHighlighting: values.semanticHighlighting,
    colors: values.colors,
    tokenColors,
    semanticTokenColors: values.semantic,
  };

  const output = path.join(root, "themes", `${path.basename(variant, ".json")}-color-theme.json`);
  fs.writeFileSync(output, JSON.stringify(theme, null, 2) + "\n");
  console.log(`${path.basename(output)}: ${Object.keys(theme.colors).length} colors, ${tokenColors.length} token rules, ${Object.keys(theme.semanticTokenColors).length} semantic tokens`);

  const borderless = {
    $schema: values.$schema,
    name: `${values.name} Borderless`,
    type: values.type,
    include: `./${path.basename(output)}`,
    colors: borderlessColors,
  };
  const borderlessFile = `${path.basename(variant, ".json")}-borderless-color-theme.json`;
  fs.writeFileSync(path.join(root, "themes", borderlessFile), JSON.stringify(borderless, null, 2) + "\n");
}
