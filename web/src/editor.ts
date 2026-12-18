import { $, logo } from "./dom.js"
import type { Colors, Palette, Sample } from "./types.js"

export function applyColor(id: string, color: string) {
  const key = id.startsWith("#") ? `token-${id.slice(1)}` : id.replaceAll(".", "-")
  $("editor").style.setProperty(`--${key}`, color)
}

export function renderEditor({ label, colors, values }: Palette, sample: Sample, edits: Colors) {
  const { file, name, lines, icon } = sample
  $("title").textContent = label
  $("filename").replaceChildren(logo(icon), file)
  $("mode").replaceChildren(logo(icon), name)

  for (const [id, color] of Object.entries({ ...colors, ...values, ...edits }))
    applyColor(id, color)
  $("code").replaceChildren(
    ...lines.map((tokens, i) => {
      const line = document.createElement("div")
      line.dataset.line = String(i + 1)
      for (const [text, id, style] of tokens) {
        const span = document.createElement("span")
        span.textContent = text
        span.style.color = `var(--token-${id.slice(1)}, ${id})`
        if (style & 1) span.style.fontStyle = "italic"
        if (style & 2) span.style.fontWeight = "bold"
        if (style & 4) span.style.textDecoration = "underline"
        line.append(span)
      }
      return line
    }),
  )
}
