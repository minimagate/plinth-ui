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

