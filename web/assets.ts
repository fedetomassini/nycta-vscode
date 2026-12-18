import { readFileSync, mkdirSync, cpSync, copyFileSync, writeFileSync } from "node:fs"

type Icon = { width?: number; height?: number; body: string }
const read = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8"))

export function copyAssets(files: { icon: string }[]) {
  mkdirSync("dist/fonts", { recursive: true })
  for (const font of ["space-grotesk", "jetbrains-mono"]) {
    const dir = `node_modules/@fontsource-variable/${font}`
    copyFileSync(`${dir}/LICENSE`, `dist/fonts/${font}-LICENSE.txt`)
    for (const style of font === "jetbrains-mono" ? ["normal", "italic"] : ["normal"]) {
      copyFileSync(
        `${dir}/files/${font}-latin-wght-${style}.woff2`,
        `dist/fonts/${font}-${style}.woff2`,
      )
    }
  }
  mkdirSync("dist/icons", { recursive: true })
  const icons = read<{ width: number; height: number; icons: Record<string, Icon> }>(
    "node_modules/@iconify-json/vscode-icons/icons.json",
  )
  for (const name of [...files.map((file) => file.icon), "markdown", "vscode"]) {
    const icon = icons.icons[`file-type-${name}`]
    writeFileSync(
      `dist/icons/${name}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.width ?? icons.width} ${icon.height ?? icons.height}">${icon.body}</svg>`,
    )
  }
  for (const name of [
    "git-fork",
    "moon",
    "sun",
    "moon-star",
    "sun-dim",
    "git-branch",
    "chevron-down",
    "files",
    "palette",
    "rotate-ccw",
    "braces",
    "copy",
    "check",
    "x",
    "info",
  ]) {
    copyFileSync(`node_modules/lucide-static/icons/${name}.svg`, `dist/icons/${name}.svg`)
  }
  copyFileSync("node_modules/lucide-static/LICENSE", "dist/icons/lucide-LICENSE.txt")
  copyFileSync("vscode-icons-LICENSE.txt", "dist/icons/vscode-icons-LICENSE.txt")

  cpSync(".build/src", "dist/src", { recursive: true })
  for (const file of ["index.html", "globals.css", "../assets/icon.png"])
    copyFileSync(file, `dist/${file.split("/").pop()}`)
}
