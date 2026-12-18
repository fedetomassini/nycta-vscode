export const validHex = (value: string) => /^#?[\da-f]{6}$/i.test(value)

export const clamp = (value: number) => Math.max(0, Math.min(1, value))

export function fromHex(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const v = Math.max(r, g, b)
  const delta = v - Math.min(r, g, b)
  const s = v ? delta / v : 0
  const sector = v === r ? g - b : v === g ? b - r + 2 * delta : r - g + 4 * delta
  const h = delta ? (360 + (60 * sector) / delta) % 360 : 0

  return { h, s, v }
}

export function toHex(h: number, s: number, v: number) {
  function channel(offset: number) {
    const k = (offset + h / 60) % 6
    const intensity = v * (1 - s * clamp(Math.min(k, 4 - k)))
    return Math.round(intensity * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return "#" + [5, 3, 1].map(channel).join("").toUpperCase()
}
