# Plinth UI: rules for agents

`plinth.css` is one stylesheet: tokens, a small base, layout primitives and plain HTML components, set in the system font. `plinth.js` is optional and adds the motion that CSS cannot do alone. `icons/` holds the Lucide icons the kit uses. No build step, no framework, no icon font.

```html
<html lang="en">                              <!-- data-theme="light" or "dark" to force one; omit to follow the system -->
<link rel="stylesheet" href="plinth.css">
<script src="plinth.js" defer></script>      <!-- optional -->
```

Everything lives in `@layer plinth.*`, one sub-layer per family (`plinth.components.button`, `plinth.components.overlay`, …), so any unlayered CSS you write wins. Put page layout in your own CSS only when the layout primitives below are not enough, and use Plinth's tokens in it, never raw values.

## Rules

1. **No border strokes. Ever.** No `border`, no 1px ring, no outline around cards, inputs, menus, dialogs, tables, tabs or buttons. Separate with surface contrast (`--bg` → `--bg-2` → `--fill-*`) and space. No drop shadow inside a component: `--shadow-overlay` is only for layers that float above the page (dialogs, sheets, menus, popovers, the command palette, toasts, tooltips, the action bar, a card while it is dragged). The only lines allowed are hairline separators (`--line`) between rows of a list, a table, an accordion, a section header and a menu. Focus rings stay: they are accessibility, not decoration.
2. **Tokens only.** Colours, sizes, radii, spacing and motion come from the variables below. Never hard-code a hex, a pixel radius, a font size or a duration.
3. **Small type, fixed spacing.** Controls are 28px (small 24px). Text is 12–14px; 22 and 28 are for one heading and one title. Gaps are 4, 6, 8 or 12px inside components; 16–28px between groups; 40px between sections. Nothing oversized, no empty cards.
4. **Nested radius = outer radius − inset.** When a surface sits inside another with an even inset, its radius is the outer radius minus the inset: menu 10 with 4px padding → 6px items; segmented track 10 with 2px padding → 8px segments; field 7 with a key inset 4px → 3px key; field 7 with a button inset 2px → 5px button; code block 10 with a 4px inset → 6px copy button. If the inset is as large as the outer radius, the inner element keeps its own radius.
5. **Not pill-shaped.** Controls use 7px. Only switch, badge, toast, progress and slider track are pills; avatars and dots are circles.
6. **One primary button per view**, at the end of the action row. Cancel is `btn-text` to its left.
7. **Neutral; colour means status.** Everything is grey and ink. Green, orange and red appear only for done, waiting and failed (or danger), always with a word, never colour alone. Running is `tone-live`.
8. **Weight before size.** Medium is 450, strong 500, nothing bolder.
9. **Both themes.** Every screen must read in light and dark. Tokens flip on their own; never use a colour that only works on white.
10. **Motion is short and quiet.** Use the motion tokens only. Enter with `--ease`, fold with `--ease-in-out`, exit faster with `--ease-exit`. No overshoot except `--ease-spring` on choice controls (checkbox, radio, switch, slider thumb). A press darkens the fill; a plain button also dips to 0.97, but a button that opens a menu, popover or dialog never moves. Animate `opacity` and `translate` (and `scale` no lower than 0.96), never layout except `<details>` folding. Everything respects `prefers-reduced-motion`.
11. **Accessible by default.** Real `<button>`, `<label>`, `<dialog>`, `<table>`, `<details>`; an `aria-label` on every icon-only button; `aria-hidden="true"` on decorative icons.
12. **States.** Design empty (`.empty`), loading (`.spinner`, `.skeleton`, `.progress`, `.typing`), error (`.field-error`, `.alert.tone-red`), disabled (`disabled`) and long content (`.table-scroll`, ellipsis in `.card-title`, `.list-item-text`).

## Tokens

| Group | Tokens | Use |
|---|---|---|
| Surfaces | `--bg` `--bg-2` `--bg-3` `--overlay` `--raised` | page; grouped card and sidebar; raised on grouped; dialogs, menus, popovers, toasts; selected segment, tooltips |
| Fills | `--fill-1` `--fill-2` `--fill-3` `--fill-press` | translucent greys: inputs, wells, user messages; hover and secondary buttons; hovered buttons, tracks, unchecked boxes; a button held down (`--primary-press` for the primary) |
| Lines | `--line` `--scrim` | hairlines between rows; dialog backdrop |
| Ink | `--ink` `--ink-2` `--ink-3` | text; secondary text and icons; hints, placeholders, column heads |
| Focus | `--focus` `--ring` | focus outline; soft focus ring around fields |
| Primary | `--primary` `--primary-hover` `--on-primary` | ink fill: primary button, checked boxes and switches, slider fill |
| Status | `--green` `--orange` `--red`, each with `-text` and `-soft`; `--red-fill` `--red-fill-hover` `--on-color` | dots, readable text, tinted surface; the danger button |
| Shadow | `--shadow-overlay` | floating layers only; never inside a component |
| Radius | `--radius-well` 4 · `--radius-key` 5 · `--radius-ctl` 7 · `--radius-card` 10 · `--radius-composer` 12 · `--radius-frame` 16 · `--radius-pill` | tags and checkboxes · keys · controls · cards, menus, tracks · composer, popover · dialogs, sheets |
| Space | `--space-1` 2 · `-2` 4 · `-3` 6 · `-4` 8 · `-5` 12 · `-6` 16 · `-7` 20 · `-8` 24 · `-9` 28 · `-10` 40 · `-11` 64 · `-12` 96 | |
| Size | `--h-ctl` 28 · `--h-ctl-sm` 24 · `--h-row` 40 · `--h-header` 44 | control, small control, list and section row, card header and accordion row |
| Width | `--w-narrow` 430 · `--w-copy` 578 · `--w-page` 840 · `--w-wide` 1200 · `--w-sidebar` 272 · `--w-menu` 170 | |
| Font | `--font` system sans (-apple-system), everywhere, code included | no monospace, no web fonts |

Light: white page, `#f5f5f5` grouped, `#1d1d1d` ink. Dark is pure neutral grey: `#111111` page, `#1a1a1a` grouped, `#1f1f1f` overlays, `#383838` raised, `#ededed` ink. There is no brand colour: the primary button is ink, black in light and white in dark.

## Typography

One small scale. Body text tracks at −0.01em.

| Class | Token | Size / line | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `.title` | `--text-title` | 28 / 36 | −0.03em | 500 | one per page, the page name |
| `.heading` | `--text-heading` | 22 / 28 | −0.02em | 500 | dialog titles, big numbers (`.stat`) |
| `.label` | `--text-label` | 14 / 20 | −0.01em | 500 | section titles, field labels; menu items, nav items and the composer use 14/20 at 400 |
| `.body` | `--text-body` | 14 / 22 | −0.01em | 400 | default text, tables, messages, card titles |
| `.meta` | `--text-meta` | 13 / 17 | −0.01em | 400 | buttons, inputs, tabs, secondary facts (ink-2) |
| `.caption` | `--text-caption` | 12 / 16 | −0.01em | 400 | hints, timestamps, column heads, badges (ink-3) |
| `.eyebrow` | `--text-caption` | 12 / 16, caps | 0.08em | 500 | rare section kicker |
| `.prose` | `--text-body` | 14 / 1.65 | −0.01em | 400 | long-form copy, max 68ch |

`--text-tiny` (10) exists only for `.avatar-sm` initials. Helpers: `.num` (tabular figures; use for every column of numbers), `.muted`, `.sr-only`. Sentence case everywhere. Numbers keep their unit and real precision.

## Spacing and layout

Spacing comes from the 12-step `--space-*` scale. Each surface has a fixed padding:

| Surface | Padding | Notes |
|---|---|---|
| Page (`.page`) | 24 top, 28 sides, 96 bottom | 20 sides under 760px |
| Section | 40 between sections | `.section + .section` |
| Section header | 40 tall row, hairline below, 4 below it | `.section-header` |
| Card | 12 (`.card-body`), 44 header row with 12 sides | |
| Dialog / sheet | 20 | 16 to the close button; 16 before body; 20 before actions |
| Popover | 12 | radius 12 |
| Menu | 4 | items 4 × 8, radius 6 |
| List row | 40 tall (`.list-item`), key/value row 32 (`.row`), settings row 56 (`.setting`) | |
| Table | head 36 tall, cells 10 vertical, 6 between columns | |
| Sidebar | 8 | 272 wide, gap 16 between nav groups |

Vertical rhythm: 4 between a label and its text, 6 between a field label and input, 12 inside a group (`.stack`), 24 between groups (`.stack-loose`), 40 between sections. Horizontal: 8 between buttons (`.btn-row`, `.cluster`), 12 between a row's text and its control.

Widths: forms and auth 430 (`.page-narrow`), reading 578 (`.page-copy`, `.page-description`), app pages 840 (`.page`), dashboards 1200 (`.page-wide`).

Density: one title per page, one primary action. Prefer a list with hairlines over a grid of cards; use cards only to group facts that belong together. Never nest cards. Keep a screen to two text sizes plus the title. Build screens from the blocks at the end of this file (sidebar, toolbar, inspector, board, form layout) before writing layout CSS.

Layout primitives: `.app` (sidebar + main grid), `.main`, `.page` (+ `.page-narrow`, `.page-copy`, `.page-wide`, `.page-center`), `.page-header`, `.page-description`, `.section`, `.section-header`, `.section-title`, `.stack` (+ `.stack-tight` 6, `.stack-loose` 24), `.cluster` (wrapping row, gap 8), `.spread` (space-between row), `.grid` (auto-fill cards ≥240, gap 12), `.setting` (+ `.setting-title`, `.setting-hint`).

Recipe: app shell with a list page.

```html
<div class="app">
  <aside class="sidebar">
    <nav class="nav">
      <a class="nav-item" href="/projects" aria-current="page"><svg class="lucide">…</svg><span>Projects</span><span class="count">24</span></a>
    </nav>
  </aside>
  <main class="main">
    <div class="page">
      <header class="page-header">
        <div><h1 class="title">Projects</h1><p class="page-description">Every project in this workspace.</p></div>
        <button class="btn btn-primary"><svg class="lucide">…</svg>New project</button>
      </header>
      <section class="section">
        <div class="section-header"><h2 class="section-title">Recent</h2><span class="caption">12 projects</span></div>
        <div class="list">
          <a class="list-item" href="#"><svg class="lucide">…</svg><span class="list-item-text">Atlas redesign</span><span class="list-item-meta">4 min</span></a>
        </div>
      </section>
    </div>
  </main>
</div>
```

Recipe: settings page.

```html
<div class="page">
  <header class="page-header"><h1 class="title">Settings</h1></header>
  <section class="section">
    <div class="section-header"><h2 class="section-title">Notifications</h2></div>
    <div class="list">
      <div class="setting">
        <div><div class="setting-title">Email on mentions</div><div class="setting-hint">Sent when someone mentions you.</div></div>
        <input class="switch" type="checkbox" role="switch" aria-label="Email on mentions">
      </div>
    </div>
  </section>
</div>
```

Recipe: centred form (sign-in, onboarding).

```html
<div class="page page-narrow page-center">
  <h1 class="heading">Sign in</h1>
  <form class="stack-loose stack" style="margin-top: var(--space-8)">
    <label class="field"><span class="field-label">Email</span><input class="input" type="email"></label>
    <button class="btn btn-primary btn-block">Continue</button>
  </form>
</div>
```

Recipe: dashboard.

```html
<div class="page page-wide">
  <header class="page-header"><h1 class="title">Overview</h1><div class="segmented" role="tablist">…</div></header>
  <div class="grid">
    <div class="card"><div class="card-body"><div class="stat"><strong>99.9%</strong><span>Uptime this month</span></div></div></div>
  </div>
</div>
```

## Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 120ms | hover colours, every exit |
| `--dur` | 180ms | fades, menus and popovers opening, switch thumb, command highlight |
| `--dur-slow` | 260ms | dialogs, folding, sliding indicators, toasts, reordering |
| `--dur-sheet` | 400ms | sheets sliding in |
| `--ease` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | things that arrive or move: fades, rises, indicators |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | things that fold: `<details>` height and its chevron, together |
| `--ease-spring` | `linear(…)`, about 4% overshoot | choice controls only: checkbox and radio squeeze and pop, switch thumb stretch and glide, slider thumb grow |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | leaving: short and quick |

One recipe per kind, no exceptions:

| Kind | Enter | Exit |
|---|---|---|
| Press, buttons | darker fill (`--fill-press`, `--primary-press`) and 0.97, 60ms in, `--dur` back; triggers of menus, popovers and dialogs keep the fill change only | same |
| Press, rows, segments, days, chips | one step darker fill, 60ms | same |
| Checkbox, radio, switch, slider | squeeze 0.88, mark pops 0.5 → 1, thumb stretches and glides, all `--ease-spring` | same |
| Menu, popover, select picker | fade, 4px drop, `--dur` `--ease` | fade, `--dur-fast` `--ease-exit` |
| Dialog, command palette | fade, 8px rise, 0.98 → 1, `--dur-slow` `--ease` | fade, 0.98, `--dur-fast` |
| Sheet | slide from its edge, `--dur-sheet` `--ease` | slide back, `--dur-slow` |
| Toast, action bar | fade, 8px rise, `--dur-slow` | fade, 4px sink, `--dur` `--ease-exit` |
| Tooltip | fade, 2px, after 400ms | fade, `--dur-fast` |
| `<details>` | height and chevron together, `--dur-slow` `--ease-in-out` | same |
| Indicator (segmented, tabs) | slide and resize, `--dur-slow` `--ease` | — |

`<details>` content never puts margin on its outside edge: the kit makes `::details-content` a `flow-root`, so the fold ends exactly where it lands. A demo or layout that holds something foldable anchors it to the top, never centres it vertically, so the row under the pointer never moves. Reduced motion turns every duration to 1ms.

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

## Components

Buttons. Put the icon first; a trailing chevron takes `.btn-chevron`.

```html
<button class="btn btn-primary">Save</button>
<button class="btn">Secondary</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-danger">Delete</button>
<button class="btn btn-text">Cancel</button>
<button class="btn btn-sm">Small</button>
<button class="btn">Filter<svg class="btn-chevron">…chevron-down…</svg></button>
<button class="btn btn-icon" aria-label="More"><svg class="lucide">…</svg></button>      <!-- 28 square; add btn-sm for 24, btn-primary or btn-danger for a filled one -->
<button class="btn" aria-busy="true"><span class="spinner"></span>Saving</button>
<div class="btn-group"><button class="btn">Day</button><button class="btn">Week</button></div>   <!-- joined -->
<div class="btn-row">…</div>                                                                    <!-- spaced row -->
<div class="actions"><button class="btn btn-text">Cancel</button><button class="btn btn-primary">Save</button></div>
```

Fields.

```html
<label class="field">
  <span class="field-label">Name</span>
  <input class="input" placeholder="Atlas redesign">
  <span class="field-hint">Shown to your team.</span>
</label>
<label class="field"><span class="field-label">Email</span><input class="input" aria-invalid="true"><span class="field-error">Enter a valid email.</span></label>
<input class="input input-sm">
<textarea class="input"></textarea>                       <!-- grows with content where supported -->
<select class="input"><option>Editor</option></select>    <!-- styled picker where appearance: base-select works -->
<div class="input-group"><svg class="lucide">…search…</svg><input class="input" placeholder="Search"><span class="kbd">⌘K</span></div>
<div class="input-group"><input class="input" value="https://…"><button class="btn btn-icon" aria-label="Copy"><svg class="lucide">…</svg></button></div>
```

Choices and slider.

```html
<label class="choice"><input class="check" type="checkbox"> Notify me</label>
<label class="choice"><input class="radio" type="radio" name="r"> Draft</label>
<label class="choice"><input class="switch" type="checkbox" role="switch"> Auto-save</label>
<input class="slider" type="range" min="0" max="100" value="64" aria-label="Volume">
```

Segmented control: view switches inside a page. With buttons (`role="tab"`, `aria-selected`), links (`aria-current="page"`) or radios.

```html
<div class="segmented" role="tablist">
  <button class="segment" role="tab" aria-selected="true">Files <span class="count">24</span></button>
  <button class="segment" role="tab" aria-selected="false">Activity</button>
</div>
<div class="segmented"><label class="segment"><input type="radio" name="v" checked>Day</label><label class="segment"><input type="radio" name="v">Week</label></div>
```

Tabs: page-level sections, text with a 2px ink indicator.

```html
<div class="tabs" role="tablist">
  <button class="tab" role="tab" aria-selected="true" aria-controls="p1">Overview</button>
  <button class="tab" role="tab" aria-selected="false" aria-controls="p2">Activity <span class="count">12</span></button>
</div>
<div class="tab-panel" id="p1">…</div><div class="tab-panel" id="p2" hidden>…</div>
```

Status and labels. Tones: `tone-green` done, `tone-orange` waiting, `tone-red` failed, `tone-live` running (pulses).

```html
<span class="badge tone-green">Done</span>
<span class="dot tone-live"></span>
<span class="tag">pdf</span> <span class="tag tone-red">−4%</span>
<span class="kbd">⌘K</span>
<span class="avatar">AK</span>   <!-- avatar-sm 20, avatar-lg 40; <img> inside for photos -->
<span class="avatar-stack"><span class="avatar">AK</span><span class="avatar">LM</span></span>
```

Cards, rows, lists and stats. A card is a grouped surface, never a bordered box. `a.card` and `button.card` get hover and press.

```html
<div class="card">
  <div class="card-header"><span class="card-title">Atlas</span><span class="badge tone-green">Active</span></div>
  <div class="card-body list">
    <div class="row"><span>Files</span><span class="num">214</span></div>
  </div>
</div>
<div class="list">
  <a class="list-item" href="#"><svg class="lucide">…</svg><span class="list-item-text">Quarterly report</span><span class="list-item-meta">2 h</span></a>
</div>
<div class="stat"><strong>99.9%</strong><span>Uptime this month</span></div>
```

Table. Numeric columns take `.num`; wrap wide tables in `.table-scroll`.

```html
<table class="table">
  <thead><tr><th>Member</th><th class="num">Storage</th></tr></thead>
  <tbody><tr><td>Amara Okafor</td><td class="num">18.4 GB</td></tr></tbody>
</table>
```

Navigation.

```html
<aside class="sidebar">
  <nav class="nav">
    <div class="nav-label">Projects</div>
    <a class="nav-item" href="/projects/atlas" aria-current="page"><svg class="lucide">…</svg><span>Atlas</span><span class="count">24</span></a>
  </nav>
</aside>
<ol class="breadcrumbs"><li><a href="#">Projects</a></li><li><span aria-current="page">Atlas</span></li></ol>
<nav class="pagination" aria-label="Pages">
  <button class="btn btn-icon btn-sm" aria-label="Previous"><svg class="lucide">…</svg></button>
  <a href="?p=1">1</a><a href="?p=2" aria-current="page">2</a><span class="gap">…</span><a href="?p=9">9</a>
  <button class="btn btn-icon btn-sm" aria-label="Next"><svg class="lucide">…</svg></button>
</nav>
```

Disclosure and accordion. Both animate open and closed.

```html
<details class="disclosure"><summary>Called <code>list_changes</code></summary><pre class="code">…</pre></details>
<div class="accordion">
  <details open><summary>Who can edit a project?</summary><p>Owners and editors.</p></details>
  <details><summary>Who can see files?</summary><p>Everyone in the workspace.</p></details>
</div>
```

Dialog and sheet. Native `<dialog>`; open with `commandfor`/`command="show-modal"` or `dialog.showModal()`.

```html
<button class="btn" commandfor="confirm" command="show-modal">Delete</button>
<dialog class="dialog" id="confirm" closedby="any" aria-labelledby="confirm-title">
  <button class="btn btn-icon btn-sm dialog-close" commandfor="confirm" command="close" aria-label="Close"><svg class="lucide">…x…</svg></button>
  <h2 class="dialog-title" id="confirm-title">Delete file?</h2>
  <p class="dialog-text">“Q3 roadmap.pdf” will be removed for all 12 members.</p>
  <div class="dialog-body">…</div>
  <div class="actions">
    <button class="btn btn-text" commandfor="confirm" command="close">Cancel</button>
    <button class="btn btn-danger">Delete</button>
  </div>
</dialog>
<dialog class="sheet" id="details" closedby="any">…same parts…</dialog>   <!-- slides from the right; sheet-left for the left -->
```

`.dialog-lg` widens a dialog to 640 for forms.

Menu, context menu and popover. Popovers anchor to their trigger (CSS anchor positioning, with `plinth.js` filling in).

```html
<button class="btn" popovertarget="m">Actions</button>
<div class="menu" id="m" popover role="menu">
  <div class="menu-label">File</div>
  <button class="menu-item" role="menuitem"><svg class="lucide">…</svg><span>Rename</span><span class="kbd">R</span></button>
  <button class="menu-item" role="menuitemcheckbox" aria-checked="true"><svg class="lucide">…</svg><span>Show preview</span><svg class="lucide menu-check">…check…</svg></button>
  <hr class="menu-separator">
  <button class="menu-item menu-item-danger" role="menuitem"><span>Delete</span></button>
</div>

<div data-contextmenu="row-menu">Right-click me</div>
<div class="menu" id="row-menu" popover role="menu">…</div>

<button class="btn" popovertarget="share">Share</button>
<div class="popover" id="share" popover><div class="popover-title">Share project</div>…</div>
```

Tooltips. `data-tip` for short, non-essential hints (CSS only); `data-cursor` for a label that follows the pointer (needs `plinth.js`); `.tooltip` for a static bubble.

```html
<button class="btn btn-icon" aria-label="Share" data-tip="Copy a share link">…</button>   <!-- data-tip-side="bottom" to flip -->
<a class="list-item" href="/p/atlas" data-cursor="Open project">…</a>
<span class="tooltip">Copied</span>
```

Feedback.

```html
<div class="toast-region" role="status" aria-live="polite"></div>      <!-- or let Plinth.toast() create it -->
<div class="toast">Saved <button class="btn btn-text">Undo</button></div>
<div class="alert tone-orange" role="status"><svg class="lucide">…</svg><div><strong>Storage at 80%.</strong> Upgrade to keep uploading.</div><button class="btn btn-sm">Upgrade</button></div>
<progress class="progress" value="64" max="100"></progress>          <!-- no value: indeterminate -->
<span class="spinner"></span>
<span class="skeleton" style="width: 60%"></span>                     <!-- .skeleton.avatar for a round one -->
<span class="typing"><span></span></span>                             <!-- the agent is writing -->
<div class="empty"><span class="empty-icon"><svg class="lucide">…</svg></span><strong>No files yet</strong><p>Uploaded files appear here.</p><button class="btn btn-sm btn-primary">Upload file</button></div>
<hr class="divider">   <span class="divider-v"></span>
```

Code. System font, no monospace.

```html
<pre class="code"><span class="k">const</span> files = list(<span class="s">"atlas"</span>) <span class="c">// newest first</span></pre>
<div class="code-block">
  <div class="code-header"><span>files.js</span><button class="btn btn-icon btn-sm" aria-label="Copy"><svg class="lucide">…</svg></button></div>
  <pre class="code">…</pre>
</div>
```

Inline `<code>` is styled automatically.

Agent surfaces.

```html
<form class="composer">
  <textarea placeholder="Ask the agent…" aria-label="Message"></textarea>
  <div class="composer-tools"><button class="btn btn-icon btn-sm" type="button" aria-label="Attach"><svg class="lucide">…</svg></button></div>   <!-- optional -->
  <button class="btn btn-icon btn-sm btn-primary" aria-label="Send"><svg class="lucide">…arrow-up…</svg></button>
</form>

<div class="thread">
  <div class="msg msg-user">Which files changed this week?</div>
  <div class="msg">
    <div class="step step-done">Searched <code>files</code></div>   <!-- step-run, step-fail -->
    <p>Three files changed, 9 of the 14 edits by Lena Novak.</p>
    <div class="msg-actions"><button class="btn btn-icon" aria-label="Copy"><svg class="lucide">…</svg></button></div>
    <div class="msg-meta">4.2s · 3 tools</div>
  </div>
</div>
```

## Blocks

Blocks are the families above components: a sidebar, a command palette, a board, an inspector. They live in `@layer plinth.blocks.*`, are built from the same tokens and components, and follow the same 12 rules. Reach for a block before writing layout CSS. Compose screens from blocks; never invent a new container for something a block already does.

Sidebar blocks. Workspace switcher, search, foldable groups, a footer, and a 44px rail. `plinth.js` collapses it with a view transition.

```html
<aside class="sidebar">
  <div class="sidebar-header">
    <button class="workspace"><span class="workspace-mark">A</span><span>Atlas</span><svg class="lucide">…chevrons-up-down…</svg></button>
    <button class="btn btn-icon btn-sm" data-sidebar-toggle aria-expanded="true" aria-label="Collapse sidebar"><svg class="lucide">…panel-left…</svg></button>
  </div>
  <button class="search-trigger" commandfor="palette" command="show-modal"><svg class="lucide">…search…</svg><span>Search</span><span class="kbd">⌘K</span></button>
  <nav class="nav"><a class="nav-item" href="/" aria-current="page" data-tip="Home"><svg class="lucide">…</svg><span>Home</span><span class="kbd">G H</span></a></nav>
  <details class="nav-group" open>
    <summary>Projects<button class="btn btn-icon btn-sm nav-action" aria-label="New project"><svg class="lucide">…plus…</svg></button></summary>
    <nav class="nav"><a class="nav-item" href="#"><span class="dot tone-live"></span><span>Q3 roadmap</span></a></nav>
  </details>
  <div class="sidebar-footer">
    <div class="sidebar-note"><strong>Storage</strong><progress class="progress" value="82" max="100"></progress>16.4 of 20 GB used</div>
    <button class="nav-item"><span class="avatar avatar-sm">LN</span><span>Lena Novak</span></button>
  </div>
</aside>
<aside class="sidebar sidebar-rail">…the same items with aria-label and data-tip…</aside>   <!-- or data-collapsed on .sidebar -->
<div class="nav nav-sub">…</div>                                                         <!-- one indented level, after its parent item -->
<div class="tree"><details open><summary class="tree-item"><svg class="lucide">…folder…</svg><span>reports</span></summary><div class="tree"><a class="tree-item" href="#" aria-current="page"><svg class="lucide">…</svg><span>q3.md</span></a></div></details></div>
```

Card blocks. Sections, footers, hover controls, metrics and option cards. Deltas stay neutral: the arrow tells the direction, not a colour.

```html
<div class="card">
  <div class="card-header">
    <div class="identity"><span class="avatar">AO</span><div class="identity-text"><span class="identity-name">Amara Okafor</span><span class="identity-meta">Design lead</span></div></div>
    <div class="card-controls"><button class="btn btn-icon btn-sm" aria-label="More"><svg class="lucide">…</svg></button></div>   <!-- shows on hover -->
  </div>
  <div class="card-section"><div class="card-section-title">Owner</div>…</div>
  <div class="card-section">…</div>                                                     <!-- hairline between sections -->
  <div class="card-footer"><span>Joined March 2024</span><span class="badge tone-green">Active</span></div>
</div>
<div class="card"><div class="card-body metric">
  <span class="metric-label">Active members</span>
  <span class="metric-value">1,284<span class="delta"><svg class="lucide">…arrow-up…</svg>4.2%</span></span>
  <div class="spark" aria-hidden="true"><i style="--v:.4"></i><i style="--v:.7"></i><i style="--v:1"></i></div>
</div></div>
<div class="metrics"><div class="metric">…</div><div class="metric">…</div></div>   <!-- one strip, hairlines between -->
<fieldset class="options" aria-label="Plan">                                     <!-- options-row for a horizontal set -->
  <label class="option"><input class="radio" type="radio" name="plan" checked><span class="option-text"><span class="option-title">Team</span><span class="option-hint">Unlimited members</span></span><span class="option-meta">$12 / seat</span></label>
</fieldset>
```

Toolbar. Search, filters and views above a list or table; a floating action bar while rows are selected; sortable columns. `plinth.js` keeps the bar, the count, select-all and the sort in sync.

```html
<div class="toolbar">
  <div class="input-group"><svg class="lucide">…search…</svg><input class="input" placeholder="Search files" aria-label="Search files"></div>
  <button class="btn btn-ghost"><svg class="lucide">…list-filter…</svg>Filter</button>
  <div class="toolbar-end"><div class="segmented" role="tablist">…</div><button class="btn btn-primary">Upload</button></div>
</div>
<div class="filters">
  <span class="filter"><span>Status</span><span>is</span><button class="filter-value">Active</button><button class="filter-remove" aria-label="Remove status filter"><svg class="lucide">…x…</svg></button></span>
</div>
<div class="table-scroll" data-selection="bar">
  <table class="table">
    <thead><tr><th><input class="check" type="checkbox" data-select-all aria-label="Select all"></th><th aria-sort="ascending"><button class="sort">File</button></th><th class="num"><button class="sort">Size</button></th></tr></thead>
    <tbody><tr><td><input class="check" type="checkbox" data-select aria-label="Select q3.pdf"></td><td>q3.pdf</td><td class="num">2.4 MB</td></tr></tbody>
  </table>
</div>
<div class="action-bar" id="bar" hidden>
  <span class="action-bar-count" data-selection-count="selected">0 selected</span><span class="divider-v"></span>
  <button class="btn btn-ghost btn-sm">Download</button>
  <button class="btn btn-icon btn-sm" data-selection-clear aria-label="Clear selection"><svg class="lucide">…x…</svg></button>
</div>
```

Command palette. One `dialog.command` per app, opened by ⌘K or Ctrl K when it has `data-hotkey="k"`. `plinth.js` filters items by their text, `data-keywords` and group label, moves a highlight with the arrows or the pointer, runs the item on Enter and closes the dialog.

```html
<dialog class="command" id="palette" data-hotkey="k" closedby="any" aria-label="Command palette">
  <div class="command-search"><svg class="lucide">…search…</svg><input placeholder="Search or run a command" aria-label="Command"></div>
  <div class="command-list">
    <div class="command-group">
      <div class="command-label">Actions</div>
      <button class="command-item" data-keywords="create add"><svg class="lucide">…plus…</svg><span>New project</span><span class="kbd">⌘N</span></button>
      <button class="command-item"><svg class="lucide">…folder…</svg><span>Q3 roadmap</span><span class="command-meta">Amara Okafor</span></button>
    </div>
    <div class="command-empty" hidden>No results.</div>
  </div>
  <div class="command-footer"><span><span class="kbd">↑</span><span class="kbd">↓</span>to move</span><span><span class="kbd">↵</span>to open</span></div>
</dialog>
<button class="search-trigger" commandfor="palette" command="show-modal"><svg class="lucide">…search…</svg><span>Search</span><span class="kbd">⌘K</span></button>
```

Inspector. Facts about one thing in two columns; values that open a menu are `button.prop-edit`.

```html
<aside class="panel">                                           <!-- panel-docked: full height, 272 wide, next to .main -->
  <div class="panel-header"><span class="panel-title">Q3 summary.pdf</span><button class="btn btn-icon btn-sm" aria-label="Close"><svg class="lucide">…x…</svg></button></div>
  <div class="panel-section">
    <dl class="props">
      <dt>Owner</dt><dd><button class="prop-edit" popovertarget="owner-menu"><span class="avatar avatar-sm">AO</span><span>Amara Okafor</span></button></dd>
      <dt>Label</dt><dd><button class="prop-edit"><span class="prop-empty">Empty</span></button></dd>
      <dt>Size</dt><dd class="num">2.4 MB</dd>
    </dl>
  </div>
  <details class="panel-section" open><summary class="panel-section-title">Details</summary><dl class="props">…</dl></details>
</aside>
```

Activity feed. Events tied by a hairline, comments with reactions, and inbox rows.

```html
<div class="feed">
  <div class="feed-item"><span class="avatar avatar-sm">LN</span><div class="feed-body"><strong>Lena Novak</strong> moved <strong>Q3 roadmap</strong> to In review</div><span class="feed-time">4m</span></div>
  <div class="feed-item"><span class="feed-icon"><span class="dot tone-green"></span></span><div class="feed-body"><strong>Tests</strong> passed<div class="feed-quote">…</div></div><span class="feed-time">2m</span></div>
</div>
<div class="comment"><span class="avatar">SR</span><div class="comment-main">
  <div class="comment-head"><strong>Sofia Reyes</strong><span>2 h</span></div>
  <p class="comment-body">…</p>
  <div class="comment-actions"><button class="reaction" aria-pressed="true">👍 <span class="num">4</span></button><button class="btn btn-ghost btn-sm">Reply</button></div>
</div></div>
<div class="list"><a class="inbox-item" href="#" data-unread><span class="inbox-title">Kenji mentioned you</span><span class="inbox-time">4m</span><span class="inbox-snippet">“Can you check slide 6?”</span></a></div>
```

Board. Columns on the grouped surface, cards that lift. `plinth.js` makes each card draggable, moves it with Alt and the arrow keys, animates the others out of the way, updates the counts and fires `plinth:move`.

```html
<div class="board">                                             <!-- --board-column sets the column width, default 248 -->
  <section class="board-column" aria-label="To do">
    <header class="board-header">To do<span class="count">2</span><button class="btn btn-icon btn-sm" aria-label="Add card"><svg class="lucide">…plus…</svg></button></header>
    <div class="board-list">
      <article class="board-card"><div class="board-card-title">Write pricing page copy</div><div class="board-card-meta"><span class="tag">copy</span><span>Fri</span><span class="avatar avatar-sm">LN</span></div></article>
    </div>
    <button class="board-add"><svg class="lucide">…plus…</svg>Add card</button>
  </section>
</div>
```

Form layout. Sections with the title and hint on the left from 540px wide, fields on the right; uploads, affixes and one-time codes. `plinth.js` moves focus through `.code-input`, takes a pasted code and fires `plinth:complete`.

```html
<form class="form">
  <section class="form-section">
    <div><h3 class="form-section-title">Profile</h3><p class="form-section-hint">Shown on your comments.</p></div>
    <div class="form-fields">
      <div class="form-row"><label class="field">…</label><label class="field">…</label></div>
      <label class="field"><span class="field-label">Link</span><span class="input-affix"><span>atlas.app/</span><input class="input" value="lena"></span></label>
    </div>
  </section>
  <div class="form-footer"><span class="caption">Saved 4 min ago</span><button class="btn btn-text" type="button">Cancel</button><button class="btn btn-primary">Save</button></div>
</form>
<label class="dropzone"><input type="file" multiple aria-label="Upload files"><span class="dropzone-icon"><svg class="lucide">…upload…</svg></span><strong>Drop files or click to upload</strong><span>Up to 50 MB each</span></label>
<div class="list"><div class="file"><span class="file-icon"><svg class="lucide">…file-text…</svg></span><div class="file-main"><span class="file-name">q3.pdf</span><progress class="progress" value="64" max="100"></progress><span class="file-meta">1.5 of 2.4 MB</span></div><button class="btn btn-icon btn-sm" aria-label="Cancel upload"><svg class="lucide">…x…</svg></button></div></div>
<div class="code-input" role="group" aria-label="Verification code"><input inputmode="numeric" autocomplete="one-time-code" aria-label="Digit 1">…<span class="code-input-gap" aria-hidden="true"></span>…</div>
```

Steps. A stepper counts its items and marks every step before `aria-current="step"` done; a checklist opens each row to one sentence and one action.

```html
<ol class="stepper"><li class="stepper-item">Account</li><li class="stepper-item" aria-current="step">Invite</li><li class="stepper-item">Billing</li></ol>
<ol class="stepper stepper-vertical"><li class="stepper-item"><span class="stepper-text">Connect source<small>214 files found</small></span></li>…</ol>
<div class="checklist">
  <details class="checklist-item" data-done><summary>Create a workspace</summary><div>Done on Oct 2.</div></details>
  <details class="checklist-item" open><summary>Invite your team</summary><div>Members see every project you share.<button class="btn btn-sm btn-primary">Invite members</button></div></details>
</div>
```

Calendar. A month grid of 32px days that starts on Monday. Today takes `aria-current="date"`, the pick `aria-selected`; a range marks its ends with `calendar-range-start` and `calendar-range-end` and the days between with `calendar-range`. Arrow keys, Home and End move focus by day and week, skipping disabled days; with `data-select`, `plinth.js` moves the selection on click or Enter and fires `plinth:date`.

```html
<div class="calendar" data-select>
  <div class="calendar-header"><span>December 2026</span><button class="btn btn-icon btn-sm" aria-label="Previous month">…</button><button class="btn btn-icon btn-sm" aria-label="Next month">…</button></div>
  <div class="calendar-grid">
    <span class="calendar-weekday" aria-hidden="true">Mo</span>…
    <button class="calendar-day calendar-outside" tabindex="-1">30</button>
    <button class="calendar-day" aria-current="date" aria-label="December 23, 2026">23</button>
  </div>
</div>
<button class="input" type="button" popovertarget="due"><svg class="lucide">…calendar…</svg>Dec 18, 2026</button>
<div class="popover" id="due" popover><div class="calendar" data-select>…</div></div>
```
