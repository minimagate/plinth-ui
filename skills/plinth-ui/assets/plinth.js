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
    tip.el.style.translate = `${tip.x}px ${tip.y}px`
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
    root.querySelectorAll(".command").forEach((command) => commandSetup(command))
    root.querySelectorAll("[data-selection]").forEach((scope) => selectionSync(scope))
    root.querySelectorAll(".board-card:not([draggable])").forEach((card) => {
      card.draggable = true
      if (!card.hasAttribute("tabindex") && !card.matches("a, button")) card.tabIndex = 0
    })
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


  const spring = () => getComputedStyle(document.documentElement).getPropertyValue("--ease-spring").trim() || "ease-out"
  let uid = 0
  const idOf = (el, prefix) => el.id || (el.id = `plinth-${prefix}-${++uid}`)

  const flip = (els, change) => {
    const before = new Map(els.map((el) => [el, el.getBoundingClientRect()]))
    change()
    if (still.matches) return
    const easing = spring()
    before.forEach((box, el) => {
      const now = el.getBoundingClientRect()
      const dx = box.left - now.left
      const dy = box.top - now.top
      if (dx || dy) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 320, easing })
    })
  }

  // Sidebar collapse: [data-sidebar-toggle] or [data-sidebar-toggle="sidebar-id"]
  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-sidebar-toggle]")
    if (!button) return
    const sidebar = button.dataset.sidebarToggle ? document.getElementById(button.dataset.sidebarToggle) : button.closest(".sidebar")
    if (!sidebar) return
    const toggle = () => {
      const collapsed = sidebar.toggleAttribute("data-collapsed")
      button.setAttribute("aria-expanded", String(!collapsed))
    }
    if (!document.startViewTransition || still.matches) return toggle()
    sidebar.style.viewTransitionName = "plinth-sidebar"
    document.startViewTransition(toggle).finished.finally(() => (sidebar.style.viewTransitionName = ""))
  })

  // Command palette: dialog.command or any .command with a .command-search input
  const commandItems = (command) => [...command.querySelectorAll(".command-item")].filter((item) => !item.hidden)

  const commandSelect = (command, item, scroll) => {
    const list = command.querySelector(".command-list")
    const input = command.querySelector(".command-search input")
    command.querySelectorAll('.command-item[aria-selected="true"]').forEach((other) => other !== item && other.setAttribute("aria-selected", "false"))
    let mark = list?.querySelector(":scope > .command-highlight")
    if (list && !mark) {
      mark = document.createElement("div")
      mark.className = "command-highlight"
      mark.setAttribute("aria-hidden", "true")
      mark.setAttribute("data-still", "")
      list.prepend(mark)
    }
    if (!item) {
      mark?.setAttribute("hidden", "")
      input?.removeAttribute("aria-activedescendant")
      return
    }
    item.setAttribute("aria-selected", "true")
    input?.setAttribute("aria-activedescendant", idOf(item, "command"))
    if (mark) {
      const wasHidden = mark.hasAttribute("hidden")
      if (wasHidden) mark.setAttribute("data-still", "")
      mark.removeAttribute("hidden")
      mark.style.setProperty("--highlight-y", `${item.offsetTop}px`)
      mark.style.setProperty("--highlight-h", `${item.offsetHeight}px`)
      requestAnimationFrame(() => requestAnimationFrame(() => mark.removeAttribute("data-still")))
    }
    if (scroll) item.scrollIntoView({ block: "nearest" })
  }

  const commandFilter = (command) => {
    const input = command.querySelector(".command-search input")
    const terms = (input?.value || "").toLowerCase().split(/\s+/).filter(Boolean)
    let shown = 0
    command.querySelectorAll(".command-item").forEach((item) => {
      const group = item.closest(".command-group")?.querySelector(".command-label")?.textContent || ""
      const text = `${item.textContent} ${item.dataset.keywords || ""} ${group}`.toLowerCase()
      const match = terms.every((term) => text.includes(term))
      item.hidden = !match
      if (match) shown++
    })
    command.querySelectorAll(".command-group").forEach((group) => (group.hidden = !group.querySelector(".command-item:not([hidden])")))
    const empty = command.querySelector(".command-empty")
    if (empty) empty.hidden = shown > 0
    const list = command.querySelector(".command-list")
    if (list) list.scrollTop = 0
    commandSelect(command, commandItems(command)[0], false)
  }

  const commandSetup = (command) => {
    if (command.dataset.ready) return
    command.dataset.ready = ""
    const input = command.querySelector(".command-search input")
    const list = command.querySelector(".command-list")
    if (input && list) {
      input.setAttribute("role", "combobox")
      input.setAttribute("aria-expanded", "true")
      input.setAttribute("aria-autocomplete", "list")
      input.setAttribute("aria-controls", idOf(list, "list"))
      list.setAttribute("role", "listbox")
      command.querySelectorAll(".command-item").forEach((item) => item.setAttribute("role", "option"))
    }
    commandFilter(command)
  }

  document.addEventListener("input", (event) => {
    const command = event.target.closest?.(".command")
    if (command && event.target.matches(".command-search input")) commandFilter(command)
  })

  document.addEventListener("keydown", (event) => {
    const command = event.target.closest?.(".command")
    if (!command || event.isComposing) return
    const items = commandItems(command)
    const current = items.findIndex((item) => item.getAttribute("aria-selected") === "true")
    const pick = { ArrowDown: items[current + 1] ?? items[0], ArrowUp: items[current - 1] ?? items.at(-1), Home: items[0], End: items.at(-1) }
    if (event.key in pick && !(event.target.matches("input") && ["Home", "End"].includes(event.key))) {
      event.preventDefault()
      commandSelect(command, pick[event.key], true)
    } else if (event.key === "Enter" && items[current]) {
      event.preventDefault()
      items[current].click()
    }
  })

  document.addEventListener("pointermove", (event) => {
    const item = event.target.closest?.(".command-item")
    if (item && item.getAttribute("aria-selected") !== "true") commandSelect(item.closest(".command"), item, false)
  }, { passive: true })

  document.addEventListener("click", (event) => {
    const item = event.target.closest?.(".command-item")
    const dialog = item?.closest("dialog.command")
    if (dialog && !item.hasAttribute("data-keep-open")) dialog.close()
  })

  document.addEventListener("keydown", (event) => {
    if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return
    const dialog = [...document.querySelectorAll("dialog.command[data-hotkey]")].find((d) => d.dataset.hotkey.toLowerCase() === event.key.toLowerCase())
    if (!dialog) return
    event.preventDefault()
    if (dialog.open) return dialog.close()
    document.querySelectorAll("dialog[open]").forEach((other) => other !== dialog && other.close())
    dialog.showModal()
  })

  document.addEventListener("toggle", (event) => {
    const command = event.target
    if (!command.matches?.("dialog.command") || !command.open) return
    commandSetup(command)
    const input = command.querySelector(".command-search input")
    if (input) {
      input.value = ""
      commandFilter(command)
      input.focus()
    }
  }, true)

  // Selection: [data-selection="action-bar-id"] holding .check[data-select] and an optional .check[data-select-all]
  const selectionSync = (scope) => {
    const boxes = [...scope.querySelectorAll(".check[data-select]")]
    const checked = boxes.filter((box) => box.checked).length
    const all = scope.querySelector(".check[data-select-all]")
    if (all) {
      all.checked = checked > 0 && checked === boxes.length
      all.indeterminate = checked > 0 && checked < boxes.length
    }
    boxes.forEach((box) => box.closest("tr, .list-item, .board-card")?.setAttribute("aria-selected", String(box.checked)))
    const bar = document.getElementById(scope.dataset.selection)
    if (!bar) return
    const count = bar.querySelector("[data-selection-count]")
    if (count) {
      const label = count.dataset.selectionCount || "selected"
      const text = `${checked} ${label}`
      if (count.textContent !== text && checked > 0) {
        count.textContent = text
        count.removeAttribute("data-bump")
        void count.offsetWidth
        count.setAttribute("data-bump", "")
      }
    }
    bar.hidden = checked === 0
  }

  document.addEventListener("change", (event) => {
    const scope = event.target.closest?.("[data-selection]")
    if (!scope) return
    if (event.target.matches(".check[data-select-all]")) scope.querySelectorAll(".check[data-select]").forEach((box) => (box.checked = event.target.checked))
    if (event.target.matches(".check[data-select], .check[data-select-all]")) selectionSync(scope)
  })

  document.addEventListener("click", (event) => {
    const clear = event.target.closest?.("[data-selection-clear]")
    if (!clear) return
    const bar = clear.closest(".action-bar")
    const scope = bar && document.querySelector(`[data-selection="${CSS.escape(bar.id)}"]`)
    if (!scope) return
    scope.querySelectorAll(".check[data-select]").forEach((box) => (box.checked = false))
    selectionSync(scope)
  })

  // Sortable tables: th > button.sort
  const cellValue = (row, index, numeric) => {
    const text = row.cells[index]?.textContent.trim() || ""
    if (!numeric) return text
    const n = parseFloat(text.replace(/[^\d.,-]/g, "").replace(/,/g, ""))
    const unit = text.match(/\b([KMGT])B\b/i)?.[1]?.toUpperCase()
    return (isNaN(n) ? -Infinity : n) * (unit ? 1024 ** " KMGT".indexOf(unit) : 1)
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("th > .sort")
    const th = button?.parentElement
    const table = th?.closest("table")
    const body = table?.tBodies[0]
    if (!body) return
    const next = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending"
    th.parentElement.querySelectorAll("th[aria-sort]").forEach((other) => other !== th && other.removeAttribute("aria-sort"))
    th.setAttribute("aria-sort", next)
    const index = th.cellIndex
    const numeric = th.classList.contains("num")
    const rows = [...body.rows]
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" })
    rows.sort((a, b) => {
      const x = cellValue(a, index, numeric)
      const y = cellValue(b, index, numeric)
      const order = numeric ? x - y : collator.compare(x, y)
      return next === "ascending" ? order : -order
    })
    flip(rows, () => body.append(...rows))
  })

  // Board: .board-card[draggable] moved between .board-list, with Alt+arrows on the keyboard
  let dragged = null

  const boardCount = (board) =>
    board?.querySelectorAll(".board-column").forEach((column) => {
      const count = column.querySelector(".board-header > .count")
      if (count) count.textContent = column.querySelectorAll(".board-list > .board-card").length
    })

  const boardMove = (card, list, before) => {
    const board = card.closest(".board")
    if (before === card || (before === card.nextElementSibling && list === card.parentElement && before)) return
    flip([...board.querySelectorAll(".board-card")], () => list.insertBefore(card, before || null))
    boardCount(board)
    card.dispatchEvent(new CustomEvent("plinth:move", { bubbles: true, detail: { list, index: [...list.children].indexOf(card) } }))
  }

  document.addEventListener("dragstart", (event) => {
    const card = event.target.closest?.(".board-card")
    if (!card) return
    dragged = card
    event.dataTransfer.effectAllowed = "move"
    event.dataTransfer.setData("text/plain", card.textContent.trim())
    requestAnimationFrame(() => card.setAttribute("data-dragging", ""))
  })

  document.addEventListener("dragover", (event) => {
    const list = dragged && event.target.closest?.(".board-list")
    if (!list || list.closest(".board") !== dragged.closest(".board")) return
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
    const column = list.closest(".board-column")
    document.querySelectorAll(".board-column[data-over]").forEach((other) => other !== column && other.removeAttribute("data-over"))
    column?.setAttribute("data-over", "")
    const after = [...list.querySelectorAll(":scope > .board-card:not([data-dragging])")].find((card) => {
      const box = card.getBoundingClientRect()
      return event.clientY < box.top + box.height / 2
    })
    const target = after || null
    if (dragged.parentElement === list && (dragged.nextElementSibling === target || (!target && dragged === list.lastElementChild))) return
    if (!list.dataset.moving) {
      list.dataset.moving = ""
      boardMove(dragged, list, target)
      setTimeout(() => delete list.dataset.moving, 90)
    }
  })

  document.addEventListener("drop", (event) => {
    if (dragged && event.target.closest?.(".board-list")) event.preventDefault()
  })

  document.addEventListener("dragend", () => {
    if (!dragged) return
    dragged.removeAttribute("data-dragging")
    document.querySelectorAll(".board-column[data-over]").forEach((column) => column.removeAttribute("data-over"))
    dragged = null
  })

  document.addEventListener("keydown", (event) => {
    const card = event.target.closest?.(".board-card")
    if (!card || !event.altKey || !event.key.startsWith("Arrow")) return
    const list = card.parentElement
    const lists = [...card.closest(".board").querySelectorAll(".board-list")]
    const at = lists.indexOf(list)
    event.preventDefault()
    if (event.key === "ArrowUp" && card.previousElementSibling) boardMove(card, list, card.previousElementSibling)
    else if (event.key === "ArrowDown" && card.nextElementSibling) boardMove(card, list, card.nextElementSibling.nextElementSibling)
    else if (event.key === "ArrowLeft" && lists[at - 1]) boardMove(card, lists[at - 1], null)
    else if (event.key === "ArrowRight" && lists[at + 1]) boardMove(card, lists[at + 1], null)
    card.focus()
  })

  // Code input: .code-input > input, one character each
  const codeBoxes = (input) => [...input.parentElement.querySelectorAll(":scope > input")]

  const codeFill = (input, chars) => {
    const boxes = codeBoxes(input)
    let at = boxes.indexOf(input)
    for (const char of chars) {
      if (!boxes[at]) break
      boxes[at].value = char
      boxes[at].removeAttribute("data-filled")
      void boxes[at].offsetWidth
      boxes[at].setAttribute("data-filled", "")
      at++
    }
    ;(boxes[at] || boxes.at(-1)).focus()
    if (boxes.every((box) => box.value)) input.parentElement.dispatchEvent(new CustomEvent("plinth:complete", { bubbles: true, detail: { code: boxes.map((box) => box.value).join("") } }))
  }

  document.addEventListener("input", (event) => {
    const input = event.target
    if (!input.matches?.(".code-input > input")) return
    const chars = input.value.replace(/\s/g, "")
    if (!chars) return input.removeAttribute("data-filled")
    input.value = ""
    codeFill(input, chars)
  })

  document.addEventListener("keydown", (event) => {
    const input = event.target
    if (!input.matches?.(".code-input > input")) return
    const boxes = codeBoxes(input)
    const at = boxes.indexOf(input)
    if (event.key === "Backspace" && !input.value && boxes[at - 1]) {
      event.preventDefault()
      boxes[at - 1].value = ""
      boxes[at - 1].removeAttribute("data-filled")
      boxes[at - 1].focus()
    } else if (event.key === "ArrowLeft" && boxes[at - 1]) {
      event.preventDefault()
      boxes[at - 1].focus()
    } else if (event.key === "ArrowRight" && boxes[at + 1]) {
      event.preventDefault()
      boxes[at + 1].focus()
    }
  })

  document.addEventListener("paste", (event) => {
    const input = event.target
    if (!input.matches?.(".code-input > input")) return
    event.preventDefault()
    codeFill(input, (event.clipboardData?.getData("text") || "").replace(/\s/g, ""))
  })

  document.addEventListener("focusin", (event) => {
    if (event.target.matches?.(".code-input > input")) event.target.select()
  })

  // Dropzone: data-over while a file hovers it
  for (const type of ["dragenter", "dragover"]) {
    document.addEventListener(type, (event) => {
      const zone = event.target.closest?.(".dropzone")
      if (zone && event.dataTransfer?.types.includes("Files")) zone.setAttribute("data-over", "")
    })
  }

  for (const type of ["dragleave", "drop"]) {
    document.addEventListener(type, (event) => {
      const zone = event.target.closest?.(".dropzone")
      if (zone && (type === "drop" || !zone.contains(event.relatedTarget))) zone.removeAttribute("data-over")
    })
  }

  // Filters: .filter-remove fades the chip out, then removes it
  document.addEventListener("click", (event) => {
    const remove = event.target.closest?.(".filter-remove")
    const filter = remove?.closest(".filter")
    if (!filter || filter.hasAttribute("data-leaving")) return
    const parent = filter.parentElement
    filter.dispatchEvent(new CustomEvent("plinth:remove", { bubbles: true }))
    filter.setAttribute("data-leaving", "")
    const siblings = [...parent.children].filter((el) => el !== filter)
    setTimeout(() => flip(siblings, () => filter.remove()), still.matches ? 0 : 120)
  })

  // Toggles: .reaction[aria-pressed] and .calendar-day selection
  document.addEventListener("click", (event) => {
    const reaction = event.target.closest?.(".reaction[aria-pressed]")
    if (reaction) {
      const on = reaction.getAttribute("aria-pressed") !== "true"
      reaction.setAttribute("aria-pressed", String(on))
      const count = reaction.querySelector(".num")
      if (count) count.textContent = Number(count.textContent) + (on ? 1 : -1)
    }
    const day = event.target.closest?.(".calendar[data-select] .calendar-day")
    if (day && !day.disabled) {
      day.closest(".calendar").querySelectorAll('.calendar-day[aria-selected="true"]').forEach((other) => other.setAttribute("aria-selected", "false"))
      day.setAttribute("aria-selected", "true")
      day.dispatchEvent(new CustomEvent("plinth:date", { bubbles: true, detail: { date: day.dataset.date || day.textContent.trim() } }))
    }
  })

  // Calendar keys: arrows move by day and week, Home and End to the week's edges
  document.addEventListener("keydown", (event) => {
    const day = event.target.closest?.(".calendar-day")
    if (!day) return
    const days = [...day.closest(".calendar-grid").querySelectorAll(".calendar-day")]
    const at = days.indexOf(day)
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -(at % 7), End: 6 - (at % 7) }[event.key]
    if (step === undefined) return
    let to = at + step
    const unit = Math.sign(step) * (Math.abs(step) === 7 ? 7 : 1)
    while (days[to]?.disabled && unit) to += unit
    const next = days[to]
    if (!next || next === day) return
    event.preventDefault()
    next.focus()
  })

  // Checklists and steppers have no behaviour: they read aria-current and data-done

  window.Plinth = { toast, refresh }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => refresh())
  else refresh()
})()
