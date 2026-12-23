# Plinth UI: rules for agents

`plinth.css` is one stylesheet: tokens, a small base, layout primitives and plain HTML components, set in the system font. `plinth.js` is optional and adds the motion that CSS cannot do alone. `icons/` holds the Lucide icons the kit uses. No build step, no framework, no icon font.

```html
<html lang="en">                              <!-- data-theme="light" or "dark" to force one; omit to follow the system -->
<link rel="stylesheet" href="plinth.css">
<script src="plinth.js" defer></script>      <!-- optional -->
```

Everything lives in `@layer plinth.*`, one sub-layer per family (`plinth.components.button`, `plinth.components.overlay`, …), so any unlayered CSS you write wins. Put page layout in your own CSS only when the layout primitives below are not enough, and use Plinth's tokens in it, never raw values.

## Rules

1. **No border strokes. Ever.** No `border`, no 1px ring, no outline around cards, inputs, menus, dialogs, tables, tabs or buttons. Separate with surface contrast (`--bg` → `--bg-2` → `--fill-*`), space, and the shadow tokens (`--shadow-overlay`, `--shadow-soft`, `--shadow-raised`, `--shadow-composer`). The only lines allowed are hairline separators (`--line`) between rows of a list, a table, an accordion, a section header and a menu, and the overlay frame: dialogs, sheets, menus and popovers wear a `--frame-width` (3px) band of `--frame` with a `--frame-line` hairline on each side (`--shadow-framed`), set by the kit; their outer radius is their radius plus 3, so what sits inside keeps the usual nested radii. Focus rings stay: they are accessibility, not decoration.
2. **Tokens only.** Colours, sizes, radii, spacing and motion come from the variables below. Never hard-code a hex, a pixel radius, a font size or a duration.
3. **Small type, fixed spacing.** Controls are 28px (small 24px). Text is 12–14px; 22 and 28 are for one heading and one title. Gaps are 4, 6, 8 or 12px inside components; 16–28px between groups; 40px between sections. Nothing oversized, no empty cards.
4. **Nested radius = outer radius − inset.** When a surface sits inside another with an even inset, its radius is the outer radius minus the inset: menu 10 with 4px padding → 6px items; segmented track 10 with 2px padding → 8px segments; field 7 with a key inset 4px → 3px key; field 7 with a button inset 2px → 5px button; code block 10 with a 4px inset → 6px copy button. If the inset is as large as the outer radius, the inner element keeps its own radius.
5. **Not pill-shaped.** Controls use 7px. Only switch, badge, toast, progress and slider track are pills; avatars and dots are circles.
6. **One primary button per view**, at the end of the action row. Cancel is `btn-text` to its left.
7. **Neutral; colour means status.** Everything is grey and ink. Green, orange and red appear only for done, waiting and failed (or danger), always with a word, never colour alone. Running is `tone-live`.
8. **Weight before size.** Medium is 450, strong 500, nothing bolder.
9. **Both themes.** Every screen must read in light and dark. Tokens flip on their own; never use a colour that only works on white.
10. **Motion is short and physical.** Use the motion tokens only. Enter with `--ease` or `--ease-spring`, exit faster with `--ease-exit`. Animate `opacity`, `translate`, `scale` (transform-only), never layout. Everything respects `prefers-reduced-motion`.
11. **Accessible by default.** Real `<button>`, `<label>`, `<dialog>`, `<table>`, `<details>`; an `aria-label` on every icon-only button; `aria-hidden="true"` on decorative icons.
12. **States.** Design empty (`.empty`), loading (`.spinner`, `.skeleton`, `.progress`, `.typing`), error (`.field-error`, `.alert.tone-red`), disabled (`disabled`) and long content (`.table-scroll`, ellipsis in `.card-title`, `.list-item-text`).

## Tokens

| Group | Tokens | Use |
|---|---|---|
| Surfaces | `--bg` `--bg-2` `--bg-3` `--overlay` `--raised` | page; grouped card and sidebar; raised on grouped; dialogs, menus, popovers, toasts; selected segment, tooltips |
| Fills | `--fill-1` `--fill-2` `--fill-3` | translucent greys: inputs, wells, user messages; hover and secondary buttons; pressed, tracks, unchecked boxes |
| Lines | `--line` `--scrim` | hairlines between rows; dialog backdrop |
| Ink | `--ink` `--ink-2` `--ink-3` | text; secondary text and icons; hints, placeholders, column heads |
| Focus | `--focus` `--ring` | focus outline; soft focus ring around fields |
| Primary | `--primary` `--primary-hover` `--on-primary` | ink fill: primary button, checked boxes and switches, slider fill |
| Status | `--green` `--orange` `--red`, each with `-text` and `-soft`; `--red-fill` `--red-fill-hover` `--on-color` | dots, readable text, tinted surface; the danger button |
| Frame | `--frame` `--frame-line` `--frame-width` `--shadow-framed` | the 3px band, its hairlines and the shadow of dialogs, sheets, menus and popovers |
| Shadows | `--shadow-overlay` `--shadow-soft` `--shadow-raised` `--shadow-composer` `--shadow-composer-focus` `--shadow-thumb` | floating layers; low lift; selected segment; composer; switch and slider thumbs |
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
| Dialog / sheet | 20 | radius 16 inside a 3px frame; 16 to the close button; 16 before body; 20 before actions |
| Popover | 12 | radius 12 inside a 3px frame |
| Menu | 4 | radius 10 inside a 3px frame; items 4 × 8, radius 6 |
| List row | 40 tall (`.list-item`), key/value row 32 (`.row`), settings row 56 (`.setting`) | |
| Table | head 36 tall, cells 10 vertical, 6 between columns | |
| Sidebar | 8 | 272 wide, gap 16 between nav groups |

Vertical rhythm: 4 between a label and its text, 6 between a field label and input, 12 inside a group (`.stack`), 24 between groups (`.stack-loose`), 40 between sections. Horizontal: 8 between buttons (`.btn-row`, `.cluster`), 12 between a row's text and its control.

Widths: forms and auth 430 (`.page-narrow`), reading 578 (`.page-copy`, `.page-description`), app pages 840 (`.page`), dashboards 1200 (`.page-wide`).

Density: one title per page, one primary action. Prefer a list with hairlines over a grid of cards; use cards only to group facts that belong together. Never nest cards. Keep a screen to two text sizes plus the title.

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
| `--dur-fast` | 120ms | hover colours, press, every exit |
| `--dur` | 200ms | fades, small overlays opening |
| `--dur-slow` | 320ms | springs (overlays, switch thumb, indicators, accordion) |
| `--dur-sheet` | 460ms | sheets sliding in |
| `--ease` | `cubic-bezier(0.32, 0.72, 0, 1)` | Apple ease: fades, slides, accordion |
| `--ease-spring` | `linear(…)`, about 4% overshoot | scale and position of things that arrive or move |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | leaving: short and quick |

Built in: buttons, segments, checkboxes and pagination press to 0.96–0.97 and spring back; switch thumb springs and stretches while pressed; dialogs, menus, popovers and the base-select picker enter with `@starting-style` (fade, 4–8px rise, 0.96–0.97 scale) and leave with `allow-discrete` exits; the backdrop fades; sheets slide from the edge; `<details>` open and close with `::details-content` and `interpolate-size`; toasts rise in and sink out; tooltips appear after 400ms; skeletons shimmer; segmented and tabs slide their indicator (with `plinth.js`). Reduced motion turns every duration to 1ms and drops press scale.

## Icons

Lucide (ISC, `icons/LICENSE`), 24 viewBox. Paste the SVG inline so it inherits `currentColor`; keep `class="lucide"`, which sets stroke width 1.5 and 16px. Add `aria-hidden="true"` when the icon sits next to a word.

```html
<button class="btn"><svg class="lucide" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>New</button>
```

Sizes set by the kit: 16 in `.btn`, `.btn-icon`, `.menu-item`, `.nav-item`, `.list-item`, `.alert`, `.toast`; 14 in `.btn-sm`, `.btn-icon.btn-sm`, `.segment`, `.tab`, `.input-group`, `.msg-actions`; 12 in `.tag` and `.btn-chevron`; 20 in `.empty-icon`.

Files: `arrow-down` `arrow-left` `arrow-right` `arrow-up` `bell` `calendar` `check` `chevron-down` `chevron-left` `chevron-right` `chevron-up` `chevrons-up-down` `circle-alert` `circle-check` `clock` `code` `command` `copy` `database` `download` `ellipsis` `ellipsis-vertical` `external-link` `eye` `eye-off` `file-text` `folder` `grip-vertical` `house` `image` `inbox` `info` `layers` `link` `list-filter` `loader-circle` `lock` `log-out` `mail` `menu` `mic` `minus` `monitor` `moon` `panel-left` `paperclip` `pencil` `play` `plus` `refresh-cw` `search` `send` `settings` `share` `sliders-horizontal` `sparkles` `square` `star` `sun` `table` `trash-2` `triangle-alert` `upload` `user` `users` `x` `zap`. Need another? Copy it from Lucide unchanged.

## plinth.js

Optional, no dependencies, about 280 lines. It only reacts to markup:

| Markup | Behaviour |
|---|---|
| `data-cursor="Open project"` | a small label (`.cursor-tip`) follows the pointer with an eased lerp and fades/scales in and out. Fine pointers only; no lag under reduced motion. `data-cursor-tone="ink"` inverts it. |
| `.segmented`, `.tabs` | a sliding indicator follows the selected item. `role="tab"` children get click and ←/→/Home/End selection; `aria-controls` panels toggle `hidden`. |
| `.slider` | keeps the filled part of the track in sync. |
| `.menu[popover]`, `.popover[popover]` opened by `popovertarget` or `commandfor` | anchored under the trigger, flipping when out of room. |
| `data-contextmenu="menu-id"` | right-click opens that `.menu` at the pointer. |
| `<dialog closedby="any">`, `commandfor`/`command` | fallbacks where the browser lacks them. |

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
