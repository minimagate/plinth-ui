(() => {
  const fine = matchMedia("(pointer: fine)")
  const still = matchMedia("(prefers-reduced-motion: reduce)")
  const anchors = CSS.supports("position-area: block-end")
  const selected = '[aria-selected="true"], [aria-current="page"], :has(> input:checked)'

  const tip = { el: null, host: null, tx: 0, ty: 0, x: 0, y: 0, frame: 0, time: 0 }

  const tipElement = () => {
    if (!tip.el) {
      tip.el = document.createElement("div")
      tip.el.className = "cursor-tip"
      tip.el.setAttribute("aria-hidden", "true")
      document.body.append(tip.el)
    }
    return tip.el
  }

  const paint = () => {
    tip.el.style.transform = `translate3d(${tip.x}px, ${tip.y}px, 0)`
  }

  const step = (now) => {
    const dt = Math.min(64, now - (tip.time || now - 16.67))
    tip.time = now
    const k = still.matches ? 1 : 1 - Math.pow(0.82, dt / 16.67)
    tip.x += (tip.tx - tip.x) * k
    tip.y += (tip.ty - tip.y) * k
    paint()
    if (Math.abs(tip.tx - tip.x) < 0.1 && Math.abs(tip.ty - tip.y) < 0.1) {
      tip.x = tip.tx
      tip.y = tip.ty
      paint()
      tip.frame = 0
      tip.time = 0
      return
    }
    tip.frame = requestAnimationFrame(step)
  }

  const aim = (event) => {
    const el = tip.el
    tip.tx = Math.max(8, Math.min(event.clientX + 14, innerWidth - el.offsetWidth - 8))
    tip.ty = Math.max(8, Math.min(event.clientY + 14, innerHeight - el.offsetHeight - 8))
    if (!tip.frame) tip.frame = requestAnimationFrame(step)
  }

  const showTip = (host, event) => {
    const el = tipElement()
    const wasVisible = el.hasAttribute("data-visible")
    tip.host = host
    el.textContent = host.dataset.cursor
    if (host.dataset.cursorTone) el.dataset.tone = host.dataset.cursorTone
    else delete el.dataset.tone
    aim(event)
    if (!wasVisible) {
      tip.x = tip.tx
      tip.y = tip.ty
      paint()
    }
    el.setAttribute("data-visible", "")
  }

  const hideTip = () => {
    tip.host = null
    tip.el?.removeAttribute("data-visible")
  }

  document.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch" || !fine.matches) return
    const host = event.target.closest?.("[data-cursor]")
    if (host && host !== tip.host) showTip(host, event)
  })

  document.addEventListener("pointerout", (event) => {
    if (!tip.host) return
    const next = event.relatedTarget?.closest?.("[data-cursor]")
    if (!next) hideTip()
  })

  document.addEventListener("pointermove", (event) => {
    if (tip.host) aim(event)
  }, { passive: true })

  document.addEventListener("pointerdown", () => {
    if (tip.host) tip.el.style.scale = "0.92"
  })

  document.addEventListener("pointerup", () => {
    if (tip.el) tip.el.style.scale = ""
  })

  addEventListener("blur", hideTip)
  document.documentElement.addEventListener("pointerleave", hideTip)

  const tracks = new Set()

  const place = (track, animate) => {
    const current = track.querySelector(`:scope > :is(.segment, .tab):is(${selected})`)
    if (!current) {
      track.style.setProperty("--indicator-w", "0px")
      return
    }
    if (!animate) track.dataset.indicator = "still"
    track.style.setProperty("--indicator-x", `${current.offsetLeft}px`)
    track.style.setProperty("--indicator-w", `${current.offsetWidth}px`)
    if (!animate) requestAnimationFrame(() => requestAnimationFrame(() => (track.dataset.indicator = "")))
  }

  const resize = new ResizeObserver((entries) => entries.forEach((entry) => place(entry.target, false)))
  const watch = new MutationObserver((records) => {
    const seen = new Set()
    records.forEach((record) => {
      const track = record.target.closest?.(".segmented, .tabs")
      if (track && tracks.has(track) && !seen.has(track)) {
        seen.add(track)
        place(track, true)
      }
    })
  })

  const select = (tab) => {
    const track = tab.closest(".segmented, .tabs")
    track.querySelectorAll(':scope > [role="tab"]').forEach((other) => {
      const on = other === tab
      other.setAttribute("aria-selected", String(on))
      other.tabIndex = on ? 0 : -1
      const panel = other.getAttribute("aria-controls")
      if (panel) document.getElementById(panel)?.toggleAttribute("hidden", !on)
    })
  }

  document.addEventListener("click", (event) => {
    const tab = event.target.closest?.(':is(.segmented, .tabs) > [role="tab"]')
    if (tab && !tab.disabled) select(tab)
  })

  document.addEventListener("keydown", (event) => {
    const tab = event.target.closest?.(':is(.segmented, .tabs) > [role="tab"]')
    if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
    const all = [...tab.parentElement.querySelectorAll(':scope > [role="tab"]:not(:disabled)')]
    const index = all.indexOf(tab)
    const next = { ArrowLeft: all[index - 1] ?? all.at(-1), ArrowRight: all[index + 1] ?? all[0], Home: all[0], End: all.at(-1) }[event.key]
    event.preventDefault()
    next.focus()
    select(next)
  })

  document.addEventListener("change", (event) => {
    const track = event.target.closest?.(".segmented")
    if (track && tracks.has(track)) place(track, true)
  })

  const fill = (slider) => {
    const min = Number(slider.min || 0)
    const max = Number(slider.max || 100)
    slider.style.setProperty("--fill", `${((Number(slider.value) - min) / (max - min)) * 100}%`)
  }

  document.addEventListener("input", (event) => {
    if (event.target.matches?.(".slider")) fill(event.target)
  })

  const refresh = (root = document) => {
    root.querySelectorAll(".segmented, .tabs").forEach((track) => {
      if (tracks.has(track)) return place(track, false)
      tracks.add(track)
      track.dataset.indicator = "still"
      place(track, false)
      resize.observe(track)
      watch.observe(track, { subtree: true, attributes: true, attributeFilter: ["aria-selected", "aria-current"] })
    })
    root.querySelectorAll(".slider").forEach(fill)
  }

  const invokerOf = (popover) =>
    popover.id && document.querySelector(`[popovertarget="${CSS.escape(popover.id)}"], [commandfor="${CSS.escape(popover.id)}"]`)

  const fallbackPlace = (popover, invoker) => {
    const anchor = invoker.getBoundingClientRect()
    const box = popover.getBoundingClientRect()
    let top = anchor.bottom + 4
    if (top + box.height > innerHeight - 8) top = Math.max(8, anchor.top - box.height - 4)
    const left = Math.max(8, Math.min(anchor.left, innerWidth - box.width - 8))
    Object.assign(popover.style, { position: "fixed", margin: "0", left: `${left}px`, top: `${top}px` })
  }

  document.addEventListener("beforetoggle", (event) => {
    const popover = event.target
    if (event.newState !== "open" || !popover.matches?.(".menu, .popover") || popover.hasAttribute("data-at-pointer")) return
    const invoker = invokerOf(popover)
    if (!invoker) return
    if (anchors) {
      const name = `--plinth-${popover.id}`
      invoker.style.anchorName = name
      popover.style.positionAnchor = name
    } else requestAnimationFrame(() => fallbackPlace(popover, invoker))
  }, true)

  document.addEventListener("contextmenu", (event) => {
    const host = event.target.closest?.("[data-contextmenu]")
    const menu = host && document.getElementById(host.dataset.contextmenu)
    if (!menu) return
    event.preventDefault()
    if (menu.matches(":popover-open")) menu.hidePopover()
    menu.setAttribute("data-at-pointer", "")
    Object.assign(menu.style, { left: `${event.clientX}px`, top: `${event.clientY}px` })
    menu.showPopover()
    const box = menu.getBoundingClientRect()
    if (box.right > innerWidth - 8) menu.style.left = `${Math.max(8, event.clientX - box.width)}px`
    if (box.bottom > innerHeight - 8) menu.style.top = `${Math.max(8, event.clientY - box.height)}px`
    menu.querySelector(".menu-item")?.focus({ preventScroll: true })
  })

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    document.addEventListener("click", (event) => {
      const dialog = event.target
      if (!(dialog instanceof HTMLDialogElement) || !dialog.open || dialog.getAttribute("closedby") !== "any") return
      const box = dialog.getBoundingClientRect()
      const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
      if (outside) dialog.close()
    })
  }

  if (!("command" in HTMLButtonElement.prototype)) {
    document.addEventListener("click", (event) => {
      const button = event.target.closest?.("button[commandfor]")
      const target = button && document.getElementById(button.getAttribute("commandfor"))
      if (!target) return
      const command = button.getAttribute("command")
      if (command === "show-modal") target.showModal()
      else if (command === "close") target.close()
      else if (command === "toggle-popover") target.togglePopover()
      else if (command === "show-popover") target.showPopover()
      else if (command === "hide-popover") target.hidePopover()
    })
  }

  const toast = (message, { action, onAction, duration = 4000 } = {}) => {
    let region = document.querySelector(".toast-region")
    if (!region) {
      region = document.createElement("div")
      region.className = "toast-region"
      region.setAttribute("role", "status")
      region.setAttribute("aria-live", "polite")
      document.body.append(region)
    }
    const item = document.createElement("div")
    item.className = "toast"
    const text = document.createElement("span")
    text.textContent = message
    item.append(text)
    let timer
    const dismiss = () => {
      if (item.hasAttribute("data-leaving")) return
      clearTimeout(timer)
      item.setAttribute("data-leaving", "")
      setTimeout(() => item.remove(), still.matches ? 0 : 240)
    }
    if (action) {
      const button = document.createElement("button")
      button.className = "btn btn-text"
      button.type = "button"
      button.textContent = action
      button.addEventListener("click", () => {
        onAction?.()
        dismiss()
      })
      item.append(button)
    }
    region.append(item)
    timer = setTimeout(dismiss, duration)
    item.addEventListener("pointerenter", () => clearTimeout(timer))
    item.addEventListener("pointerleave", () => (timer = setTimeout(dismiss, duration / 2)))
    return dismiss
  }

  window.Plinth = { toast, refresh }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => refresh())
  else refresh()
})()
