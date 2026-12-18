import { $, control, icon } from "./dom.js"
import type { Colors, Roles } from "./types.js"

export function settings(label: string, roles: Roles, edits: Colors) {
  const selector = `[${label}]`
  const result: Record<string, unknown> = { "workbench.colorTheme": label }
  const ui: Colors = {}
  const textMateRules = []
  const rules: Colors = {}
  for (const [key, foreground] of Object.entries(edits)) {
    const role = roles.find((entry) => entry.id === key)
    if (!role) {
      ui[key] = foreground
      continue
    }
    textMateRules.push({ scope: role.scopes, settings: { foreground } })
    for (const token of role.semantic) rules[token] = foreground
  }
  if (Object.keys(ui).length) result["workbench.colorCustomizations"] = { [selector]: ui }
  if (textMateRules.length) {
    result["editor.tokenColorCustomizations"] = { [selector]: { textMateRules } }
    result["editor.semanticTokenColorCustomizations"] = { [selector]: { rules } }
  }
  return result
}

export function setupExport(getSettings: () => ReturnType<typeof settings>) {
  const json = control("json", HTMLTextAreaElement)

  const dialog = document.querySelector("dialog")
  if (!dialog) throw new Error("Missing settings dialog")
  $("export").onclick = () => {
    json.value = JSON.stringify(getSettings(), null, 2)
    $("copy").textContent = "Copy JSON"
    icon($("copy"), "copy")
    dialog.showModal()
  }
  $("close").onclick = () => dialog.close()
  $("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(json.value)
      $("copy").textContent = "Copied"
      icon($("copy"), "check")
    } catch {
      json.select()
      $("copy").textContent = "Select and copy manually"
    }
  }
}
