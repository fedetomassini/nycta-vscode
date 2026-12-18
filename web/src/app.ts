import type { PlaygroundData } from "../build.js"
import type { Colors } from "./types.js"
import { $, button, icon, logo } from "./dom.js"
import { renderEditor } from "./editor.js"
import { renderPalette } from "./palette.js"
import { setupExport, settings } from "./settings.js"

const response = await fetch("./data.json")
if (!response.ok) throw new Error(`Cannot load themes: ${response.status}`)
const { palettes, files, roles }: PlaygroundData = await response.json()

const overrides = palettes.map<Colors>(() => ({}))
let theme = 0
let language = 0
const byName = files
  .map((_, index) => index)
  .sort((a, b) => files[a].name.localeCompare(files[b].name))

document.querySelectorAll<HTMLElement>("[data-icon]").forEach((node) => {
  if (node.dataset.icon) icon(node, node.dataset.icon)
})

palettes.forEach(({ label }, index) => {
  const item = button(label.replace("Nycta ", ""), () => {
    theme = index
    renderTheme()
  })
  icon(item, ["moon", "sun", "moon-star", "sun-dim"][index])
  $("themes").append(item)
})

byName.forEach((index) => {
  const { name, file, icon } = files[index]
  for (const [group, text] of [
    ["language", name],
    ["files", file],
  ]) {
    const item = button(text, () => selectFile(index))
    item.prepend(logo(icon))
    $(group).append(item)
  }
})

function selectFile(index: number) {
  language = index
  $("code").scrollTo(0, 0)
  renderPreview()
}

function markActive(id: string, index: number) {
  Array.from($(id).children).forEach((node, i) =>
    node.setAttribute("aria-pressed", String(i === index)),
  )
}

function renderPreview() {
  markActive("themes", theme)
  markActive("files", byName.indexOf(language))
  markActive("language", byName.indexOf(language))
  renderEditor(palettes[theme], files[language], overrides[theme])
}

function renderTheme() {
  renderPalette(palettes[theme].values, roles, overrides[theme], () => {
    overrides[theme] = {}
    renderTheme()
  })
  renderPreview()
}

setupExport(() => settings(palettes[theme].label, roles, overrides[theme]))
renderTheme()
