import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
const v = process.argv[2] || "23"
const icons = {
  x: "x", down: "chevron-down", right: "chevron-right", left: "chevron-left", edit: "pencil", copy: "copy", bolt: "zap",
  trash: "trash-2", table: "table", gear: "settings", dots: "ellipsis", play: "play", search: "search", warn: "triangle-alert",
  alert: "circle-alert", check: "circle-check", tick: "check", up: "arrow-up", info: "info", link: "link", house: "house",
  inbox: "inbox", clip: "paperclip", mic: "mic", bell: "bell", user: "user", users: "users", folder: "folder", file: "file-text",
  mail: "mail", calendar: "calendar", star: "star", share: "share", download: "download", upload: "upload", refresh: "refresh-cw",
  clock: "clock", sparkles: "sparkles", database: "database", layers: "layers", filter: "list-filter", plus: "plus", code: "code",
  sliders: "sliders-horizontal", lock: "lock", eye: "eye", panel: "panel-left", logout: "log-out", send: "send",
  external: "external-link", sun: "sun", moon: "moon",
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
  <meta property="og:description" content="An HTML and CSS kit for agents: one stylesheet, light and dark, no build step.">
  <meta property="og:image" content="https://minimagate.github.io/plinth-ui/site/cover/cover.png">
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
    <div class="s-top-tools">
      <a class="btn btn-sm s-gh" href="https://github.com/minimagate/plinth-ui"><svg class="lucide" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>GitHub</a>
      <div class="segmented" role="radiogroup" aria-label="Theme">
        <label class="segment"><input type="radio" name="theme" value="light">Light</label>
        <label class="segment"><input type="radio" name="theme" value="dark">Dark</label>
      </div>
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
