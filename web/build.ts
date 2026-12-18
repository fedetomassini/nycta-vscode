import { readFileSync, mkdirSync, writeFileSync } from "node:fs"
import { createHighlighter } from "shiki"
import { samples } from "./samples.js"
import { copyAssets } from "./assets.js"
type Semantic = string | { foreground: string }
type Theme = {
  name: string
  type: "dark" | "light"
  colors: Record<string, string>
  tokenColors: { scope: string[]; settings: { foreground: string; fontStyle?: string } }[]
  semanticTokenColors: Record<string, Semantic>
}

const read = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8"))
const manifest = read<{ contributes: { themes: { label: string; path: string }[] } }>(
  "../package.json",
)
const themes = manifest.contributes.themes.map(({ label, path }) => {
  const file = read<Theme | { include: string; colors: Theme["colors"] }>(`../${path}`)
  const base = "include" in file ? read<Theme>(`../themes/${file.include}`) : file
  return { label, base, colors: { ...base.colors, ...file.colors } }
})
const dark = themes[0].base

const { semanticTokenColors, ...textMateTheme } = structuredClone(dark)
const highlighter = await createHighlighter({
  themes: [textMateTheme],
  langs: samples.map(([lang]) => lang),
})
const files = samples.map(([lang, name, file, code]) => {
  const { tokens } = highlighter.codeToTokens(code, { lang, theme: dark.name })
  return {
    name,
    file,
    icon: lang === "javascript" ? "js" : lang,
    lines: tokens.map((line) =>
      line.map(
        (token) =>
          [
            token.content,
            (token.color ?? dark.colors["editor.foreground"]).toUpperCase(),
            token.fontStyle ?? 0,
          ] as const,
      ),
    ),
  }
})
highlighter.dispose()

// Use the same role IDs for both palettes, even when two light colors coincide.
const foreground = (value: Semantic) => (typeof value === "string" ? value : value.foreground)
const roles = Object.entries({
  Keywords: "keyword",
  Functions: "function",
  Types: "type",
  Strings: "string",
  Numbers: "number",
  Properties: "property",
  Variables: "variable",
  Comments: "comment",
  Operators: "operator",
  "Regex & escapes": "regexp",
}).map(([name, key]) => {
  const id = foreground(semanticTokenColors[key])
  const scopes = dark.tokenColors
    .filter((rule) => rule.settings.foreground === id)
    .flatMap((rule) => rule.scope)
  const semantic = Object.keys(semanticTokenColors).filter(
    (token) => foreground(semanticTokenColors[token]) === id,
  )
  return { name, id, scopes, semantic }
})

const palettes = themes.map(({ label, base, colors }) => ({
  label,
  colors,
  values: Object.fromEntries<string>([
    ...dark.tokenColors.map(
      (rule, i) => [rule.settings.foreground, base.tokenColors[i].settings.foreground] as const,
    ),
    [dark.colors["editor.foreground"], colors["editor.foreground"]],
    ...[
      "editor.background",
      "editorLineNumber.foreground",
      "sideBar.background",
      "tab.activeBackground",
    ].map((key) => [key, colors[key]] as const),
  ]),
}))
mkdirSync("dist", { recursive: true })

copyAssets(files)
const data = { palettes, roles, files }
export type PlaygroundData = typeof data
writeFileSync("dist/data.json", JSON.stringify(data))
