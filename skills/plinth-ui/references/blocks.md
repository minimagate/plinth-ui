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
