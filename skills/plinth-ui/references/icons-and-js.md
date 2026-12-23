## Icons

Lucide (ISC, `icons/LICENSE`), 24 viewBox. Paste the SVG inline so it inherits `currentColor`; keep `class="lucide"`, which sets stroke width 1.5 and 16px. Add `aria-hidden="true"` when the icon sits next to a word.

```html
<button class="btn"><svg class="lucide" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>New</button>
```

Sizes set by the kit: 16 in `.btn`, `.btn-icon`, `.menu-item`, `.nav-item`, `.list-item`, `.alert`, `.toast`; 14 in `.btn-sm`, `.btn-icon.btn-sm`, `.segment`, `.tab`, `.input-group`, `.msg-actions`; 12 in `.tag` and `.btn-chevron`; 20 in `.empty-icon`.

Files: `arrow-down` `arrow-left` `arrow-right` `arrow-up` `bell` `calendar` `check` `chevron-down` `chevron-left` `chevron-right` `chevron-up` `chevrons-up-down` `circle-alert` `circle-check` `clock` `code` `command` `copy` `database` `download` `ellipsis` `ellipsis-vertical` `external-link` `eye` `eye-off` `file-text` `folder` `grip-vertical` `house` `image` `inbox` `info` `layers` `link` `list-filter` `loader-circle` `lock` `log-out` `mail` `menu` `mic` `minus` `monitor` `moon` `panel-left` `paperclip` `pencil` `play` `plus` `refresh-cw` `search` `send` `settings` `share` `sliders-horizontal` `sparkles` `square` `star` `sun` `table` `trash-2` `triangle-alert` `upload` `user` `users` `x` `zap`. Need another? Copy it from Lucide unchanged.

## plinth.js

Optional, no dependencies, about 690 lines. It only reacts to markup:

| Markup | Behaviour |
|---|---|
| `data-cursor="Open project"` | a small label (`.cursor-tip`) follows the pointer with an eased lerp and fades/scales in and out. Fine pointers only; no lag under reduced motion. `data-cursor-tone="ink"` inverts it. |
| `.segmented`, `.tabs` | a sliding indicator follows the selected item. `role="tab"` children get click and ←/→/Home/End selection; `aria-controls` panels toggle `hidden`. |
| `.slider` | keeps the filled part of the track in sync. |
| `.menu[popover]`, `.popover[popover]` opened by `popovertarget` or `commandfor` | anchored under the trigger, flipping when out of room. |
| `data-contextmenu="menu-id"` | right-click opens that `.menu` at the pointer. |
| `<dialog closedby="any">`, `commandfor`/`command` | fallbacks where the browser lacks them. |
| `dialog.command[data-hotkey="k"]`, `.command` | ⌘K or Ctrl K opens it; typing filters `.command-item` by text, `data-keywords` and group; ↑/↓/Home/End and the pointer move a gliding highlight; Enter runs the item. |
| `[data-sidebar-toggle]` | collapses the closest `.sidebar` (or the one whose id it names) to the rail, with a view transition. |
| `[data-selection="bar-id"]` with `.check[data-select]` and `.check[data-select-all]` | shows the `.action-bar` while rows are checked, keeps select-all and `[data-selection-count]` in sync; `[data-selection-clear]` clears. |
| `th > button.sort` | sorts the table body by that column (numbers and sizes in `.num` columns) and animates the rows into place. |
| `.board-card` | draggable between `.board-list`s, Alt + arrows on the keyboard; counts update; fires `plinth:move`. |
| `.code-input > input` | one character per box, Backspace and arrows move, paste fills all; fires `plinth:complete`. |
| `.dropzone`, `.filter-remove`, `.reaction[aria-pressed]`, `.calendar[data-select]` | drag-over state; chip fades out and the rest slide over; reaction toggles its count; day selection with `plinth:date`. |

API: `Plinth.toast("Saved", { action: "Undo", onAction, duration: 4000 })` returns a dismiss function; `Plinth.refresh()` re-scans after you insert segmented controls, tabs or sliders.

