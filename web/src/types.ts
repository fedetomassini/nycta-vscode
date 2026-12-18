import type { PlaygroundData } from "../build.js"
export type Colors = Record<string, string>
export type Palette = PlaygroundData["palettes"][number]
export type Sample = PlaygroundData["files"][number]
export type Roles = PlaygroundData["roles"]
