import { $, control } from "./dom.js"
import { clamp, fromHex, toHex, validHex } from "./colors.js"

const restore = control("restore", HTMLButtonElement)
const picker = $("picker")
const plane = $("plane")
const hue = control("hue", HTMLInputElement)
const field = control("picker-hex", HTMLInputElement)

export function openPicker(
  trigger: HTMLButtonElement,
  name: string,
  original: string,
  initial: string,
  update: (color: string) => void,
) {
  let h: number, s: number, v: number, current: string

  function load(hex: string) {
    ;({ h, s, v } = fromHex(hex))
    hue.valueAsNumber = h
    paint()
  }

  function paint() {
    current = toHex(h, s, v)
    plane.style.setProperty("--hue", String(h))
    plane.style.setProperty("--x", `${s * 100}%`)
    plane.style.setProperty("--y", `${(1 - v) * 100}%`)
    plane.setAttribute(
      "aria-label",
      `Saturation ${Math.round(s * 100)}%, brightness ${Math.round(v * 100)}%`,
    )
    $("current").style.background = current
    restore.disabled = current === original.toUpperCase()
    if (document.activeElement !== field) field.value = current
    update(current)
  }

  function move(event: PointerEvent) {
    if (!plane.hasPointerCapture(event.pointerId)) return
    const rect = plane.getBoundingClientRect()
    s = clamp((event.clientX - rect.left) / rect.width)
    v = clamp(1 - (event.clientY - rect.top) / rect.height)
    paint()
  }

  plane.onpointerdown = (event) => {
    plane.setPointerCapture(event.pointerId)
    move(event)
  }
  plane.onpointermove = move
  plane.onkeydown = (event) => {
    const step = event.shiftKey ? 0.1 : 0.01
    switch (event.key) {
      case "ArrowLeft":
        s = clamp(s - step)
        break
      case "ArrowRight":
        s = clamp(s + step)
        break
      case "ArrowDown":
        v = clamp(v - step)
        break
      case "ArrowUp":
        v = clamp(v + step)
        break
      default:
        return
    }
    event.preventDefault()
    paint()
  }
  hue.oninput = () => {
    h = Number(hue.value)
    paint()
  }
  field.oninput = () => {
    if (validHex(field.value)) load(`#${field.value.slice(-6)}`)
  }
  field.onblur = () => {
    field.value = current
  }
  restore.onclick = () => load(original)
  $("picker-title").textContent = name
  $("original").style.background = original
  load(initial)
  picker.showPopover()
  trigger.setAttribute("aria-expanded", "true")
  const anchor = trigger.getBoundingClientRect()
  const left = anchor.left - picker.offsetWidth - 20
  picker.style.left = `${left > 8 ? left : (innerWidth - picker.offsetWidth) / 2}px`
  picker.style.top = `${Math.max(8, Math.min(anchor.top - 12, innerHeight - picker.offsetHeight - 8))}px`
  plane.focus({ preventScroll: true })
  picker.onbeforetoggle = (event) => {
    if (event.newState === "closed") trigger.setAttribute("aria-expanded", "false")
  }
  $("dismiss").onclick = () => {
    picker.hidePopover()
    trigger.focus()
  }
}
window.addEventListener("resize", () => picker.hidePopover())
