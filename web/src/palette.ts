import { $, button, control } from "./dom.js"
import { openPicker } from "./picker.js"
import { validHex } from "./colors.js"
import { applyColor } from "./editor.js"
import type { Colors, Roles } from "./types.js"

export function renderPalette(values: Colors, roles: Roles, edits: Colors, onReset: () => void) {
  const reset = control("reset", HTMLButtonElement)

  reset.onclick = onReset
  reset.disabled = !Object.keys(edits).length
  const groups = {
    Syntax: roles,
    Interface: [
      { name: "Editor", id: "editor.background" },
      { name: "Line numbers", id: "editorLineNumber.foreground" },
      { name: "Sidebar", id: "sideBar.background" },
      { name: "Active tab", id: "tab.activeBackground" },
    ],
  }

  $("picker").hidePopover()
  $("colors").replaceChildren()

  for (const [group, entries] of Object.entries(groups)) {
    const heading = document.createElement("h3")
    heading.textContent = group
    $("colors").append(heading)
    for (const entry of entries) {
      const row = createSwatch(entry.name, values[entry.id], edits[entry.id], (color) => {
        if (color === values[entry.id].toUpperCase()) delete edits[entry.id]
        else edits[entry.id] = color
        applyColor(entry.id, color)
        reset.disabled = !Object.keys(edits).length
      })
      $("colors").append(row)
    }
  }
}

function createSwatch(
  name: string,
  original: string,
  edited: string | undefined,
  onChange: (color: string) => void,
) {
  let current = edited ?? original
  const row = document.createElement("div")
  row.className = "swatch"
  const swatch = button(name, () => openPicker(swatch, name, original, current, update))
  swatch.setAttribute("aria-controls", "picker")
  swatch.setAttribute("aria-expanded", "false")
  const hex = document.createElement("input")
  hex.setAttribute("aria-label", `${name} hex`)
  hex.maxLength = 7
  hex.spellcheck = false
  hex.value = current
  swatch.style.setProperty("--color", hex.value)

  function update(value: string, typing = false) {
    current = value.toUpperCase()
    if (!typing) hex.value = current
    swatch.style.setProperty("--color", current)
    onChange(current)
  }

  hex.oninput = () => {
    if (validHex(hex.value)) update(`#${hex.value.slice(-6)}`, true)
  }
  hex.onblur = () => {
    hex.value = current
  }
  row.append(swatch, hex)
  return row
}
