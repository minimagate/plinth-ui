import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

// Renders the block families' chosen examples into components.html between the blocks markers.
const root = fileURLToPath(new URL("../", import.meta.url))
globalThis.window = {}
new Function(readFileSync(`${root}site/families.js`, "utf8"))()

const picks = {
  command: ["Palette", "Trigger"],
  sidebar: ["App sidebar", "Tree"],
  toolbar: ["Toolbar", "Selection"],
  board: ["Board"],
  cards: ["Metric", "Metrics strip", "Options"],
  inspector: ["Panel"],
  feed: ["Activity", "Comment"],
  forms: ["Sections", "Code", "Upload"],
  steps: ["Stepper", "Checklist"],
  calendar: ["Month", "Range"],
}

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const indent = (html, pad) => html.split("\n").map((line) => pad + line).join("\n")

const articles = Object.entries(picks).map(([slug, labels]) => {
  const family = window.FAMILIES.find((f) => f.slug === slug)
  const cells = labels.map((label) => {
    const example = family.examples.find((e) => e.label === label)
    const html = example.html.replace(/id="demo-command"/g, 'id="show-command"').replace(/commandfor="demo-command"/g, 'commandfor="show-command"')
    return `        <div class="s-cell${example.wide ? " s-span-2" : ""}">
          <div class="s-stage${example.fit ? " s-stage-fit" : ""}">
${indent(html, "            ")}
          </div>
        </div>`
  })
  return `      <article class="s-show" data-reveal>
        <header class="s-show-info">
          <div class="s-show-name"><h2>${escape(family.name)}</h2></div>
          <div class="s-show-about"><p>${escape(family.lede.replace(/\n/g, " "))}</p><a class="s-chip" href="components/${slug}.html">Code and playground</a></div>
        </header>
${cells.join("\n")}
      </article>`
})

const section = `<!-- blocks:start -->
    <section class="s-block s-blocks" aria-labelledby="blocks">
      <header class="s-block-head" data-reveal>
        <h2 class="s-voice" id="blocks">Blocks</h2>
        <p class="s-voice s-voice-quiet">Sidebars, palettes, boards and inspectors,<br>built from the same tokens and parts.</p>
      </header>
      <div class="s-shows">
${articles.join("\n\n")}
      </div>
    </section>
    <!-- blocks:end -->`

const file = `${root}components.html`
let page = readFileSync(file, "utf8")
if (page.includes("<!-- blocks:start -->")) page = page.replace(/<!-- blocks:start -->[\s\S]*?<!-- blocks:end -->/, () => section)
else page = page.replace(/(\n    <section class="s-index")/, (match) => `\n\n    ${section}\n${match}`)
writeFileSync(file, page)
console.log(`${articles.length} block showcases`)
