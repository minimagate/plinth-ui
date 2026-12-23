const root = document.documentElement
const still = matchMedia("(prefers-reduced-motion: reduce)")

let lenis = null
if (!still.matches && window.Lenis) {
  lenis = new Lenis({ autoRaf: true, duration: 1.15, anchors: { duration: 1.15 }, allowNestedScroll: true, stopInertiaOnNavigate: true })
}

const letters = "abcdefghijklmnopqrstuvwxyz"
for (const word of document.querySelectorAll("[data-scramble]")) {
  const text = word.textContent
  word.textContent = ""
  const spoken = document.createElement("span")
  spoken.className = "sr-only"
  spoken.textContent = text
  word.append(spoken)
  const spans = [...text].map((char) => {
    const span = document.createElement("span")
    span.className = "s-char"
    span.dataset.char = char
    span.setAttribute("aria-hidden", "true")
    span.textContent = char === " " ? "\u00a0" : char
    word.append(span)
    return span
  })
  if (still.matches) continue
  const start = performance.now() + Number(word.dataset.scrambleDelay || 0)
  const resolve = spans.map((_, i) => 260 + (i / spans.length) * 900 + Math.random() * 120)
  const next = spans.map(() => 0)
  const end = Math.max(...resolve)
  const pick = (char) => {
    const pool = char === char.toUpperCase() ? letters.toUpperCase() : letters
    return pool[Math.floor(Math.random() * pool.length)]
  }
  for (const span of spans) {
    if (span.dataset.char !== " ") span.textContent = pick(span.dataset.char)
    span.style.filter = "blur(2px)"
  }
  const tick = (now) => {
    const elapsed = Math.max(0, now - start)
    spans.forEach((span, i) => {
      const target = span.dataset.char
      const p = Math.min(1, elapsed / resolve[i])
      const eased = p * p * (3 - 2 * p)
      if (target === " ") return
      if (elapsed >= resolve[i]) span.textContent = target
      else if (now >= next[i]) {
        span.textContent = pick(target)
        next[i] = now + 75 + Math.random() * 125
      }
      span.style.filter = eased >= 1 ? "" : `blur(${(1 - eased) * 2}px)`
    })
    if (elapsed < end) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

if (root.classList.contains("s-motion") && "IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add("is-in")
      seen.unobserve(entry.target)
    }
  }, { rootMargin: "0px 0px -4%", threshold: 0.08 })
  for (const el of document.querySelectorAll("[data-reveal]")) seen.observe(el)
} else {
  for (const el of document.querySelectorAll("[data-reveal]")) el.classList.add("is-in")
}

const systemDark = matchMedia("(prefers-color-scheme: dark)")
const themeInputs = [...document.querySelectorAll('input[name="theme"]')]
const showTheme = () => {
  const theme = root.dataset.theme || (systemDark.matches ? "dark" : "light")
  for (const input of themeInputs) input.checked = input.value === theme
  window.Plinth?.refresh()
}
showTheme()
systemDark.addEventListener("change", () => {
  if (root.dataset.theme) return
  showTheme()
})
for (const input of themeInputs) {
  input.addEventListener("change", () => {
    const apply = () => {
      root.dataset.theme = input.value
      localStorage.setItem("plinth-theme", input.value)
    }
    if (document.startViewTransition && !still.matches) document.startViewTransition(apply)
    else apply()
  })
}

for (const dialog of document.querySelectorAll("dialog")) {
  dialog.addEventListener("toggle", () => {
    if (!lenis) return
    if (dialog.open) lenis.stop()
    else lenis.start()
  })
}

for (const menu of document.querySelectorAll(".menu[popover]")) {
  menu.addEventListener("click", (event) => {
    if (event.target.closest(".menu-item")) menu.hidePopover()
  })
}

for (const nav of document.querySelectorAll("[data-nav]")) {
  nav.addEventListener("click", (event) => {
    const item = event.target.closest(".nav-item")
    if (!item) return
    event.preventDefault()
    for (const other of nav.querySelectorAll(".nav-item")) {
      if (other === item) other.setAttribute("aria-current", "page")
      else other.removeAttribute("aria-current")
    }
  })
}

for (const button of document.querySelectorAll("[data-toast]")) {
  button.addEventListener("click", () => window.Plinth?.toast(button.dataset.toast, { action: "Undo" }))
}

for (const button of document.querySelectorAll("[data-busy]")) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-busy") === "true") return
    const label = button.innerHTML
    button.setAttribute("aria-busy", "true")
    button.innerHTML = '<span class="spinner"></span>Uploading'
    setTimeout(() => {
      button.removeAttribute("aria-busy")
      button.innerHTML = label
    }, 1600)
  })
}

for (const bar of document.querySelectorAll("[data-fill]")) {
  let value = Number(bar.value)
  setInterval(() => {
    if (still.matches) return
    value = value >= 100 ? 8 : Math.min(100, value + 4 + Math.random() * 10)
    bar.value = value
    const out = document.getElementById(bar.dataset.fill)
    if (out) out.textContent = `${Math.round(value)}%`
  }, 700)
}

for (const form of document.querySelectorAll("[data-chat]")) {
  const thread = document.getElementById(form.dataset.chat)
  const field = form.querySelector("textarea")
  const send = () => {
    const text = field.value.trim()
    if (!text) return
    const mine = document.createElement("div")
    mine.className = "msg msg-user"
    mine.textContent = text
    const reply = document.createElement("div")
    reply.className = "msg"
    reply.innerHTML = '<div class="step step-run">Thinking</div>'
    thread.append(mine, reply)
    field.value = ""
    thread.scrollTop = thread.scrollHeight
    setTimeout(() => {
      reply.innerHTML = '<div class="step step-done">Searched <code>files</code></div><p>Found 3 matches in Atlas. The newest is Q3 roadmap.pdf, edited by Lena Novak at 09:41.</p><div class="msg-meta">1.2s · 1 tool</div>'
      thread.scrollTop = thread.scrollHeight
    }, 1100)
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    send()
  })
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      send()
    }
  })
}

const mark = document.querySelector("[data-letterpress]")
if (mark) {
  const text = mark.textContent
  mark.textContent = ""
  mark.setAttribute("aria-label", text)
  const glyphs = [...text].map((char) => {
    const span = document.createElement("span")
    span.className = "s-glyph"
    span.setAttribute("aria-hidden", "true")
    span.textContent = char
    mark.append(span)
    return span
  })
  let centers = []
  let frame = 0
  let pointer = { x: 0, y: 0 }
  const reset = () => {
    cancelAnimationFrame(frame)
    frame = 0
    for (const glyph of glyphs) glyph.style.cssText = ""
  }
  mark.addEventListener("pointerenter", () => {
    centers = glyphs.map((glyph) => {
      const box = glyph.getBoundingClientRect()
      return { x: box.left + box.width / 2 + scrollX, y: box.top + box.height / 2 + scrollY }
    })
  })
  mark.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || still.matches) return
    pointer = { x: event.pageX, y: event.pageY }
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      glyphs.forEach((glyph, i) => {
        const c = centers[i]
        if (!c) return
        const dx = c.x - pointer.x
        const reach = Math.max(0, 1 - Math.hypot(dx, (c.y - pointer.y) * 0.65) / 200)
        glyph.style.setProperty("--lift", `${-reach * 14}px`)
        glyph.style.setProperty("--turn", `${(dx / 200) * reach * 8}deg`)
        glyph.style.setProperty("--ink-mix", `${reach * 100}%`)
      })
    })
  })
  mark.addEventListener("pointerleave", reset)
  addEventListener("resize", reset)
}
