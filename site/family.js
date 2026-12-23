(() => {
  const slug = document.body.dataset.family
  const list = window.FAMILIES || []
  const index = list.findIndex((family) => family.slug === slug)
  const family = list[index]
  const main = document.getElementById("family")
  if (!family || !main) return

  const still = matchMedia("(prefers-reduced-motion: reduce)")
  const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  const lines = (text) => text.split("\n").map(escape).join("<br>")

  const tintHtml = (code) =>
    escape(code).replace(/(&lt;\/?)([a-z][a-z0-9-]*)|(\s)([a-z-]+)=("[^"]*")|(&lt;!--.*?--&gt;)/g, (all, open, tag, space, name, value, note) => {
      if (tag) return `${open}<span class="k">${tag}</span>`
      if (name) return `${space}<span class="c">${name}</span>=<span class="s">${value}</span>`
      return `<span class="c">${note}</span>`
    })

  const tintCss = (code) =>
    code
      .split("\n")
      .map((line) => {
        const safe = escape(line)
        if (/\{\s*$/.test(line)) return safe.replace(/^(\s*)(.*?)(\s*\{)$/, '$1<span class="k">$2</span><span class="c">$3</span>')
        if (/^\s*\}\s*$/.test(line)) return `<span class="c">${safe}</span>`
        const prop = safe.match(/^(\s*)(--[a-z0-9-]+|[a-z-]+)(:)(.*)$/)
        if (prop) return `${prop[1]}<span class="s">${prop[2]}</span>${prop[3]}${prop[4]}`
        return safe
      })
      .join("\n")

  const copyButton = (getText) => {
    const button = document.createElement("button")
    button.className = "btn btn-icon btn-sm"
    button.type = "button"
    button.setAttribute("aria-label", "Copy")
    button.dataset.cursor = "Copy"
    button.innerHTML = '<svg><use href="#i-copy"/></svg>'
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(getText())
        window.Plinth?.toast("Copied to the clipboard")
      } catch {
        window.Plinth?.toast("Copy is blocked here")
      }
    })
    return button
  }

  const codeBlock = (title, text, tint, foldable) => {
    const block = document.createElement("div")
    block.className = "code-block s-code"
    const head = document.createElement("div")
    head.className = "code-header"
    const name = document.createElement("span")
    name.textContent = title
    head.append(name, copyButton(() => text))
    const pre = document.createElement("pre")
    pre.className = "code"
    pre.innerHTML = tint(text)
    block.append(head, pre)
    if (foldable) {
      block.classList.add("is-folded")
      const more = document.createElement("button")
      more.className = "btn btn-sm s-unfold"
      more.type = "button"
      more.textContent = "Show all"
      more.addEventListener("click", () => {
        const folded = block.classList.toggle("is-folded")
        more.textContent = folded ? "Show all" : "Show less"
      })
      block.append(more)
    }
    return block
  }

  const layerCss = (css, layer) => {
    const head = `@layer plinth.${layer} {`
    const start = css.indexOf(head)
    if (start < 0) return ""
    let depth = 0
    let i = start + head.length - 1
    for (; i < css.length; i++) {
      if (css[i] === "{") depth++
      else if (css[i] === "}") {
        depth--
        if (depth === 0) break
      }
    }
    return css
      .slice(start + head.length, i)
      .replace(/^\n+|\s+$/g, "")
      .split("\n")
      .map((line) => line.replace(/^ {2}/, ""))
      .join("\n")
  }

  const inline = (text) =>
    escape(text)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="s-link" href="$2">$1</a>')

  const blocks = (md) => {
    const out = []
    const rows = md.split("\n")
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i]
      if (/^```/.test(row)) {
        const lang = row.slice(3).trim()
        const body = []
        while (++i < rows.length && !/^```/.test(rows[i])) body.push(rows[i])
        out.push({ type: "fence", lang, text: body.join("\n") })
      } else if (/^#{1,4} /.test(row)) {
        out.push({ type: "heading", level: row.match(/^#+/)[0].length, text: row.replace(/^#+ /, "") })
      } else if (/^\|/.test(row)) {
        const table = [row]
        while (i + 1 < rows.length && /^\|/.test(rows[i + 1])) table.push(rows[++i])
        out.push({ type: "table", rows: table })
      } else if (/^\s*([-*]|\d+\.) /.test(row)) {
        const items = [row]
        while (i + 1 < rows.length && (/^\s*([-*]|\d+\.) /.test(rows[i + 1]) || /^\s{2,}\S/.test(rows[i + 1]))) items.push(rows[++i])
        out.push({ type: /^\s*\d+\./.test(row) ? "ol" : "ul", items })
      } else if (row.trim()) {
        const para = [row]
        while (i + 1 < rows.length && rows[i + 1].trim() && !/^(```|#|\||\s*([-*]|\d+\.) )/.test(rows[i + 1])) para.push(rows[++i])
        out.push({ type: "p", text: para.join(" ") })
      }
    }
    return out
  }

  const startsWith = (text, leads) => leads.some((lead) => new RegExp(`^(\\*\\*)?${lead}`, "i").test(text))
  const isLead = (block, leads) => block.type === "p" && /^(\*\*)?[A-Z][^.:]{0,40}[.:]/.test(block.text) && startsWith(block.text, leads)
  const isHead = (block, leads) => block.type === "heading" && block.level >= 2 && startsWith(block.text, leads)

  const familyRules = (md) => {
    const all = blocks(md)
    const allLeads = list.flatMap((item) => item.leads)
    const picked = []
    for (let i = 0; i < all.length; i++) {
      const block = all[i]
      const head = isHead(block, family.leads)
      if (!head && !isLead(block, family.leads)) continue
      if (!head) picked.push(block)
      for (let j = i + 1; j < all.length; j++) {
        const next = all[j]
        if (next.type === "heading" && (next.level <= 2 || (head && next.level <= block.level))) break
        if (!head && (isLead(next, allLeads) || isHead(next, allLeads))) break
        picked.push(next)
        i = j
      }
    }
    return picked
  }

  const kitRules = (md, numbers) => {
    const start = md.indexOf("## Rules")
    if (start < 0) return []
    const end = md.indexOf("\n## ", start + 8)
    const found = new Map()
    for (const line of md.slice(start, end < 0 ? undefined : end).split("\n")) {
      const match = line.match(/^(\d+)\. (.*)$/)
      if (match) found.set(Number(match[1]), match[2])
    }
    return numbers.filter((n) => found.has(n)).map((n) => [n, found.get(n)])
  }

  const renderRules = (items) => {
    const box = document.createElement("div")
    box.className = "s-rules"
    for (const block of items) {
      if (block.type === "fence") {
        box.append(codeBlock(block.lang || "html", block.text, block.lang === "css" ? tintCss : tintHtml, false))
      } else if (block.type === "heading") {
        const h = document.createElement("h3")
        h.innerHTML = inline(block.text)
        box.append(h)
      } else if (block.type === "p") {
        const p = document.createElement("p")
        p.innerHTML = inline(block.text)
        box.append(p)
      } else if (block.type === "ul" || block.type === "ol") {
        const listEl = document.createElement(block.type)
        for (const item of block.items) {
          if (!/^\s*([-*]|\d+\.) /.test(item) && listEl.lastChild) {
            listEl.lastChild.innerHTML += " " + inline(item.trim())
            continue
          }
          const li = document.createElement("li")
          li.innerHTML = inline(item.replace(/^\s*([-*]|\d+\.) /, ""))
          listEl.append(li)
        }
        box.append(listEl)
      } else if (block.type === "table") {
        const rows = block.rows.filter((row) => !/^\|\s*:?-/.test(row))
        const scroll = document.createElement("div")
        scroll.className = "table-scroll"
        const table = document.createElement("table")
        table.className = "table"
        const thead = document.createElement("thead")
        const tbody = document.createElement("tbody")
        rows.forEach((row, n) => {
          const tr = document.createElement("tr")
          for (const cell of row.replace(/^\||\|$/g, "").split("|")) {
            const el = document.createElement(n === 0 ? "th" : "td")
            el.innerHTML = inline(cell.trim())
            tr.append(el)
          }
          ;(n === 0 ? thead : tbody).append(tr)
        })
        table.append(thead, tbody)
        scroll.append(table)
        box.append(scroll)
      }
    }
    return box
  }

  document.title = `${family.name} · Plinth UI`

  const section = (title, quiet) => {
    const el = document.createElement("section")
    el.className = "s-block"
    el.setAttribute("data-reveal", "")
    const head = document.createElement("header")
    head.className = "s-block-head"
    head.innerHTML = `<h2 class="s-voice">${escape(title)}</h2>${quiet ? `<p class="s-voice s-voice-quiet">${lines(quiet)}</p>` : ""}`
    el.append(head)
    return el
  }

  const pad = (n) => String(n).padStart(2, "0")
  main.innerHTML = `
    <header class="s-hero">
      <p class="s-kicker" data-intro><span>${pad(index + 1)}</span><span>${pad(list.length)}</span></p>
      <h1 class="s-voice" data-intro style="--d: 60ms" data-scramble data-scramble-delay="100">${escape(family.name)}</h1>
      <p class="s-voice s-voice-quiet" data-intro style="--d: 160ms">${lines(family.lede)}</p>
    </header>`

  const preview = document.createElement("section")
  preview.className = "s-examples"
  preview.setAttribute("aria-label", "Examples")
  preview.setAttribute("data-reveal", "")
  const play = section("Try it", "Edit the HTML.\nThe preview re-renders on input.")
  play.id = "try"

  family.examples.forEach((example, n) => {
    const cell = document.createElement("div")
    cell.className = `s-cell s-example${example.wide ? " s-span-2" : ""}`
    cell.dataset.cursor = "Try it"
    cell.innerHTML = `<span class="s-cell-label">${escape(example.label)}</span><div class="s-stage">${example.html}</div>`
    cell.querySelectorAll("[data-indeterminate]").forEach((input) => (input.indeterminate = true))
    cell.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, select, textarea, summary, label, [role=tab]")) return
      load(n)
      play.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" })
    })
    preview.append(cell)
  })
  const cells = [...preview.children]
  const spans = family.examples.map((example) => (example.wide ? 2 : 1))
  let column = 0
  spans.forEach((span, n) => {
    if (column + span > 3 && n > 0) {
      cells[n - 1].style.setProperty("--fill", String(spans[n - 1] + 3 - column))
      column = 0
    }
    column = (column + span) % 3
  })
  if (column) cells.at(-1).style.setProperty("--fill", String(spans.at(-1) + 3 - column))
  main.append(preview)

  const bench = document.createElement("div")
  bench.className = "s-bench"
  const tools = document.createElement("div")
  tools.className = "s-bench-tools"
  const picker = document.createElement("div")
  picker.className = "segmented"
  picker.setAttribute("role", "tablist")
  picker.setAttribute("aria-label", "Example")
  family.examples.forEach((example, n) => {
    const tab = document.createElement("button")
    tab.className = "segment"
    tab.type = "button"
    tab.setAttribute("role", "tab")
    tab.setAttribute("aria-selected", String(n === 0))
    tab.textContent = example.label
    tab.addEventListener("click", () => load(n))
    picker.append(tab)
  })
  const switches = document.createElement("div")
  switches.className = "cluster"
  switches.innerHTML = `<label class="choice"><input class="switch" type="checkbox" role="switch" data-dark> Dark</label><button class="btn btn-sm" type="button" data-reset>Reset</button>`
  tools.append(picker, switches)

  const stage = document.createElement("div")
  stage.className = "s-cell s-bench-stage"
  stage.setAttribute("aria-live", "polite")
  const editorWrap = document.createElement("div")
  editorWrap.className = "code-block s-editor"
  const editorHead = document.createElement("div")
  editorHead.className = "code-header"
  editorHead.innerHTML = "<span>HTML</span>"
  const editor = document.createElement("textarea")
  editor.className = "code s-editor-field"
  editor.spellcheck = false
  editor.setAttribute("autocapitalize", "off")
  editor.setAttribute("aria-label", "HTML")
  const mirror = document.createElement("pre")
  mirror.className = "code s-editor-mirror"
  mirror.setAttribute("aria-hidden", "true")
  const editorBody = document.createElement("div")
  editorBody.className = "s-editor-body"
  editorBody.append(mirror, editor)
  const paint = () => {
    mirror.innerHTML = tintHtml(editor.value) + "\n"
  }
  editor.addEventListener("scroll", () => {
    mirror.scrollTop = editor.scrollTop
    mirror.scrollLeft = editor.scrollLeft
  })
  editorHead.append(copyButton(() => editor.value))
  editorWrap.append(editorHead, editorBody)
  bench.append(tools, stage, editorWrap)
  play.append(bench)
  main.append(play)

  let current = 0
  const settle = (root) => {
    root.querySelectorAll("[data-indeterminate]").forEach((input) => (input.indeterminate = true))
    window.Plinth?.refresh(root)
  }
  const render = () => {
    paint()
    stage.innerHTML = editor.value.replace(/\b(id|popovertarget|commandfor|aria-controls|aria-labelledby)="([^"]+)"/g, '$1="$2-try"')
    settle(stage)
    if (family.examples[current].focus) stage.querySelector("input, textarea, select")?.focus({ preventScroll: true })
  }
  const load = (n) => {
    current = n
    editor.value = family.examples[n].html
    picker.querySelectorAll(".segment").forEach((tab, i) => tab.setAttribute("aria-selected", String(i === n)))
    render()
  }
  editor.addEventListener("input", render)
  editor.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey) return
    event.preventDefault()
    editor.setRangeText("  ", editor.selectionStart, editor.selectionEnd, "end")
    render()
  })
  const dark = switches.querySelector("[data-dark]")
  dark.addEventListener("change", () => {
    stage.dataset.theme = dark.checked ? "dark" : "light"
  })
  switches.querySelector("[data-reset]").addEventListener("click", () => load(current))
  const syncStage = () => {
    const theme = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    dark.checked = theme === "dark"
    stage.dataset.theme = dark.checked ? "dark" : "light"
  }
  syncStage()
  new MutationObserver(syncStage).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncStage)
  load(0)

  const rules = section("Rules", "Sizes, do and don’t, the kit’s rules\nand this family’s snippet from AGENTS.md.")
  main.append(rules)
  const guide = family.guide
  if (guide) {
    const spec = document.createElement("div")
    spec.className = "s-spec"
    spec.innerHTML = guide.sizes.map(([name, value]) => `<div><span>${escape(name)}</span><span>${inline(value)}</span></div>`).join("")
    const advice = document.createElement("div")
    advice.className = "s-advice"
    advice.innerHTML = `<div><h3>Do</h3><ul>${guide.do.map((line) => `<li>${inline(line)}</li>`).join("")}</ul></div><div><h3>Don’t</h3><ul>${guide.dont.map((line) => `<li>${inline(line)}</li>`).join("")}</ul></div>`
    rules.append(spec, advice)
  }
  const styles = section("Styles", "This family’s layers,\nread from plinth.css.")
  main.append(styles)

  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  const pager = document.createElement("nav")
  pager.className = "s-pager"
  pager.setAttribute("aria-label", "Families")
  pager.innerHTML = `<a href="${prev.slug}.html"><span>Previous</span>${escape(prev.name)}</a><a href="${next.slug}.html"><span>Next</span>${escape(next.name)}</a>`
  main.append(pager)

  const ready = [
    fetch("../AGENTS.md")
      .then((response) => (response.ok ? response.text() : ""))
      .then((md) => {
        const general = kitRules(md, guide?.rules || [])
        if (general.length) {
          const box = document.createElement("div")
          box.className = "s-kit-rules"
          box.innerHTML = `<h3>From the kit’s rules</h3><ol>${general.map(([n, text]) => `<li value="${n}">${inline(text)}</li>`).join("")}</ol>`
          rules.append(box)
        }
        const items = familyRules(md)
        const snippet = renderRules(items.length ? items : [{ type: "p", text: "Read the full rules in [AGENTS.md](../AGENTS.md)." }])
        snippet.insertAdjacentHTML("afterbegin", "<h3>In AGENTS.md</h3>")
        rules.append(snippet)
      }),
    fetch("../plinth.css")
      .then((response) => (response.ok ? response.text() : ""))
      .then((css) => {
        const text = family.layers.map((layer) => `@layer plinth.${layer} {\n${layerCss(css, layer).replace(/^/gm, "  ")}\n}`).join("\n\n")
        styles.append(codeBlock(`plinth.css · ${family.layers.map((layer) => layer.replace("components.", "")).join(", ")}`, text, tintCss, text.split("\n").length > 36))
      }),
  ]
  Promise.allSettled(ready).then(() => window.Plinth?.refresh())
})()
