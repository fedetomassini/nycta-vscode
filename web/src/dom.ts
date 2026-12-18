export function $(id: string) {
  const node = document.getElementById(id)
  if (!node) throw new Error(`Missing element: #${id}`)
  return node
}

export function control<T extends HTMLElement>(id: string, ctor: new () => T): T {
  const node = $(id)
  if (!(node instanceof ctor)) throw new Error(`Unexpected element: #${id}`)
  return node
}

export function icon(node: HTMLElement, name: string) {
  node.classList.add("with-icon")
  node.style.setProperty("--icon", `url("./icons/${name}.svg")`)
}

export function logo(name: string) {
  const img = new Image()
  img.className = "logo"
  img.src = `./icons/${name}.svg`
  img.alt = ""
  return img
}

export function button(text: string, action: () => void) {
  const node = document.createElement("button")
  node.textContent = text
  node.onclick = action
  return node
}
