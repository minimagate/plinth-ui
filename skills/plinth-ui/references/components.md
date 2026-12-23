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

