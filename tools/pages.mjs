import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
const v = process.argv[2] || "22"
const icons = {
  x: "x", down: "chevron-down", right: "chevron-right", left: "chevron-left", edit: "pencil", copy: "copy", bolt: "zap",
  trash: "trash-2", table: "table", gear: "settings", dots: "ellipsis", play: "play", search: "search", warn: "triangle-alert",
  alert: "circle-alert", check: "circle-check", tick: "check", up: "arrow-up", info: "info", link: "link", house: "house",
  inbox: "inbox", clip: "paperclip", mic: "mic", bell: "bell", user: "user", users: "users", folder: "folder", file: "file-text",
  mail: "mail", calendar: "calendar", star: "star", share: "share", download: "download", upload: "upload", refresh: "refresh-cw",
  clock: "clock", sparkles: "sparkles", database: "database", layers: "layers", filter: "list-filter", plus: "plus", code: "code",
  sliders: "sliders-horizontal", lock: "lock", eye: "eye", panel: "panel-left", logout: "log-out", send: "send",
  external: "external-link", sun: "sun", moon: "moon",
  updown: "chevrons-up-down", grip: "grip-vertical", arrowdown: "arrow-down", command: "command", image: "image",
  minus: "minus", monitor: "monitor", zap: "zap", vdots: "ellipsis-vertical", pin: "square", eyeoff: "eye-off",
}

const symbols = Object.entries(icons).map(([id, name]) => {
  const inner = readFileSync(`${root}icons/${name}.svg`, "utf8")
    .replace(/^[\s\S]*?<svg[\s\S]*?>/, "")
    .replace(/<\/svg>[\s\S]*$/, "")
    .replace(/\s*\n\s*/g, "")
    .replace(/\s+\/>/g, "/>")
  return `      <symbol id="i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`
})
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">\n    <defs>\n${symbols.join("\n")}\n    </defs>\n  </svg>`

const showcase = `${root}components.html`
writeFileSync(showcase, readFileSync(showcase, "utf8").replace(/<svg width="0" height="0"[\s\S]*?<\/svg>/, sprite))

globalThis.window = {}
new Function(readFileSync(`${root}site/families.js`, "utf8"))()
mkdirSync(`${root}components`, { recursive: true })
for (const f of window.FAMILIES) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta property="og:title" content="Plinth UI">
  <meta property="og:description" content="An HTML and CSS kit for agents that build interfaces. One stylesheet, 35 cascade layers, light and dark, no build step.">
  <meta property="og:image" content="https://minimagate.github.io/plinth-ui/site/cover/cover.png?v=3">
  <meta property="og:image:width" content="2560">
  <meta property="og:image:height" content="1280">
  <meta property="og:image:alt" content="An HTML and CSS kit for agents that build interfaces. One stylesheet, 35 cascade layers, light and dark, no build step.">
  <meta name="twitter:image" content="https://minimagate.github.io/plinth-ui/site/cover/cover.png?v=3">
  <meta name="twitter:card" content="summary_large_image">
  <title>${f.name} · Plinth UI</title>
  <meta name="description" content="Plinth UI ${f.name}: one component family of a neutral CSS UI kit for AI agents. Live examples, a playground with an editable HTML snippet and a dark preview switch, the family's rules from AGENTS.md, and its exact CSS from plinth.css with a copy button.">
  <meta name="description" content="${f.name} in Plinth UI: examples, playground, rules and CSS.">
  <link rel="stylesheet" href="../plinth.css?v=${v}">
  <link rel="stylesheet" href="../site.css?v=${v}">
  <script>
    const storedTheme = localStorage.getItem("plinth-theme")
    if (storedTheme === "light" || storedTheme === "dark") document.documentElement.dataset.theme = storedTheme
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("s-motion")
  </script>
</head>
<body data-family="${f.slug}">
  ${sprite}
  <div class="s-topbar" data-intro>
    <nav class="s-crumbs" aria-label="Site"><a class="s-chip" href="../index.html">Plinth UI</a><a class="s-chip" href="../components.html">Components</a></nav>
    <div class="segmented" role="radiogroup" aria-label="Theme">
      <label class="segment"><input type="radio" name="theme" value="light">Light</label>
      <label class="segment"><input type="radio" name="theme" value="dark">Dark</label>
    </div>
  </div>

  <main class="s-page" id="family"></main>

  <footer class="s-foot">
    <p class="s-foot-note"><a href="../index.html">Plinth UI</a><a href="../components.html">Components</a><a href="../skills.html">Skills</a><a href="../plinth.css">plinth.css</a><a href="../AGENTS.md">AGENTS.md</a></p>
  </footer>
  <script src="../plinth.js?v=${v}"></script>
  <script src="../site/families.js?v=${v}"></script>
  <script src="../site/family.js?v=${v}"></script>
  <script src="../site.js?v=${v}"></script>
</body>
</html>
`
  writeFileSync(`${root}components/${f.slug}.html`, html)
}
console.log(`${window.FAMILIES.length} family pages, ${symbols.length} icons`)
