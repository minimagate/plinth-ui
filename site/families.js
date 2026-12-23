const I = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`
const CHEVRON = `<svg class="btn-chevron" aria-hidden="true"><use href="#i-down"/></svg>`
const TICK = `<svg class="menu-check" aria-hidden="true"><use href="#i-tick"/></svg>`

window.FAMILIES = [
  {
    slug: "buttons",
    name: "Buttons",
    lede: "28px tall, 7px radius, 13px text.\nOne ink primary per view.",
    layers: ["components.button"],
    leads: ["Buttons"],
    guide: {
      sizes: [["Height", "28, small 24"], ["Padding", "0 12, small 0 8"], ["Radius", "7, the control radius"], ["Type", "13 at 450"], ["Icon", "16, small 14, chevron 12"], ["Gap", "6 between icon and word, 8 between buttons"]],
      do: ["One `btn-primary` per view, last in the row.", "Put Cancel as `btn-text` just left of it.", "Icon first, word second; a trailing chevron takes `.btn-chevron`.", "Give every icon-only button an `aria-label`.", "Show work with `aria-busy` and a spinner, not a disabled look."],
      dont: ["No outlined or bordered buttons.", "No pill buttons; controls stay at 7.", "No coloured buttons except red for danger.", "Never two primaries side by side."],
      rules: [1, 5, 6, 11, 12],
    },
    examples: [
      {
        label: "Action row",
        html: `<div class="actions">
  <button class="btn btn-text">Cancel</button>
  <button class="btn">Save draft</button>
  <button class="btn btn-primary">Publish</button>
</div>`,
      },
      {
        label: "Variants",
        html: `<div class="cluster">
  <button class="btn btn-primary">Primary</button>
  <button class="btn">Secondary</button>
  <button class="btn btn-ghost">Ghost</button>
  <button class="btn btn-danger">Delete</button>
  <button class="btn btn-text">Text</button>
</div>`,
      },
      {
        label: "Sizes and icons",
        html: `<div class="cluster">
  <button class="btn">${I("plus")}New project</button>
  <button class="btn btn-sm">${I("plus")}Small</button>
  <button class="btn">Filter${CHEVRON}</button>
  <button class="btn btn-icon" aria-label="More">${I("dots")}</button>
  <button class="btn btn-icon btn-sm" aria-label="Copy">${I("copy")}</button>
</div>`,
      },
      {
        label: "States",
        html: `<div class="cluster">
  <button class="btn" aria-busy="true"><span class="spinner"></span>Saving</button>
  <button class="btn btn-primary" disabled>Disabled</button>
  <button class="btn" disabled>Disabled</button>
</div>`,
      },
      {
        label: "Group and row",
        fit: true,
        html: `<div class="stack">
  <div class="btn-group">
    <button class="btn btn-icon" aria-label="Previous">${I("left")}</button>
    <button class="btn">Today</button>
    <button class="btn btn-icon" aria-label="Next">${I("right")}</button>
  </div>
  <div class="btn-row">
    <button class="btn btn-sm">Export</button>
    <button class="btn btn-sm">Share</button>
  </div>
</div>`,
      },
    ],
  },
  {
    slug: "fields",
    name: "Fields",
    lede: "28px inputs on a grey fill, no border.\nLabel, hint and error in one label.field.",
    layers: ["components.field"],
    leads: ["Fields"],
    guide: {
      sizes: [["Height", "28, small 24"], ["Padding", "0 12, small 0 8"], ["Radius", "7; a key inset 4 is 3, a button inset 2 is 5"], ["Type", "13 text, 14 label at 500, 12 hint and error"], ["Gap", "6 between label, input and hint"], ["Fill", "`--fill-1`, a `--ring` on focus"]],
      do: ["Wrap each input in a `label.field` with a visible label.", "Write hints as one short sentence.", "Mark errors with `aria-invalid` and say how to fix it.", "Put the icon or key inside `.input-group`, not beside it.", "Let textareas grow; cap them with the kit's max height."],
      dont: ["No input borders or underline styles.", "No placeholder as the only label.", "No red without a written error.", "No inputs taller than 28 outside the composer."],
      rules: [1, 4, 11, 12],
    },
    examples: [
      {
        label: "Field",
        html: `<label class="field">
  <span class="field-label">Name</span>
  <input class="input" placeholder="Atlas redesign">
  <span class="field-hint">Shown to your team.</span>
</label>`,
      },
      {
        label: "Error",
        html: `<label class="field">
  <span class="field-label">Email</span>
  <input class="input" value="amara@" aria-invalid="true">
  <span class="field-error">Enter a valid email.</span>
</label>`,
      },
      {
        label: "Focus",
        focus: true,
        html: `<label class="field">
  <span class="field-label">Workspace</span>
  <input class="input" value="Atlas">
  <span class="field-hint">Click in, or open Try it, to see the ring.</span>
</label>`,
      },
      {
        label: "Disabled and small",
        html: `<div class="stack">
  <input class="input" value="Read only" disabled aria-label="Disabled">
  <input class="input input-sm" placeholder="Small input" aria-label="Small">
</div>`,
      },
      {
        label: "Search and copy",
        html: `<div class="stack">
  <div class="input-group">${I("search")}<input class="input" placeholder="Search" aria-label="Search"><span class="kbd">⌘K</span></div>
  <div class="input-group"><input class="input" value="example.com/s/8f2a" aria-label="Link"><button class="btn btn-icon" aria-label="Copy">${I("copy")}</button></div>
</div>`,
      },
      {
        label: "Select and textarea",
        html: `<div class="stack">
  <select class="input" aria-label="Role"><option>Viewer</option><option>Editor</option><option>Admin</option></select>
  <textarea class="input" placeholder="Notes for the team" aria-label="Notes"></textarea>
</div>`,
      },
    ],
  },
  {
    slug: "choices",
    name: "Choices",
    lede: "Checkbox, radio, switch and slider.\nGrey when off, ink when on.",
    layers: ["components.choice", "components.slider"],
    leads: ["Choices"],
    guide: {
      sizes: [["Checkbox", "16 square, radius 4"], ["Radio", "16 circle"], ["Switch", "34 × 20, thumb 16"], ["Slider", "track 4, thumb 16, 20 tall"], ["Choice row", "8 between box and label, 13 type"]],
      do: ["Wrap the input and its words in `label.choice`.", "Use a switch for settings that apply at once.", "Use checkboxes for choices saved with a button.", "Use radios for one of a few; segmented for views."],
      dont: ["No custom colours on the checked state; it is ink.", "No switch without a label or `aria-label`.", "No sliders for exact numbers; use an input."],
      rules: [1, 5, 7, 11],
    },
    examples: [
      {
        label: "Checkbox",
        fit: true,
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="check" type="checkbox" checked> Notify me</label>
  <label class="choice"><input class="check" type="checkbox"> Weekly digest</label>
  <label class="choice"><input class="check" type="checkbox" data-indeterminate> Some projects</label>
</div>`,
      },
      {
        label: "Radio",
        fit: true,
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="radio" type="radio" name="state" checked> Draft</label>
  <label class="choice"><input class="radio" type="radio" name="state"> Published</label>
  <label class="choice"><input class="radio" type="radio" name="state"> Archived</label>
</div>`,
      },
      {
        label: "Switch",
        fit: true,
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="switch" type="checkbox" role="switch" checked> Auto-save</label>
  <label class="choice"><input class="switch" type="checkbox" role="switch"> Public link</label>
</div>`,
      },
      {
        label: "Disabled",
        fit: true,
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="check" type="checkbox" checked disabled> Locked on</label>
  <label class="choice"><input class="radio" type="radio" disabled> Unavailable</label>
  <label class="choice"><input class="switch" type="checkbox" role="switch" disabled> Paused by admin</label>
</div>`,
      },
      {
        label: "Slider",
        html: `<div class="stack">
  <input class="slider" type="range" min="0" max="100" value="64" aria-label="Volume">
  <input class="slider" type="range" min="0" max="100" value="24" aria-label="Threshold">
</div>`,
      },
    ],
  },
  {
    slug: "tabs",
    name: "Segmented and tabs",
    lede: "A 10px track with 2px padding.\nSegments use 10 − 2 = 8px.",
    layers: ["components.segmented", "components.tabs"],
    leads: ["Segmented", "Tabs"],
    guide: {
      sizes: [["Segmented track", "radius 10, padding 2, `--fill-1`"], ["Segment", "28 tall, radius 8, 13 at 450"], ["Tab", "36 tall, 13 at 450, 2px ink indicator"], ["Count", "12, `--ink-3`"]],
      do: ["Segmented switches views inside a page.", "Tabs split a page into sections.", "Mark the current item with `aria-selected` or `aria-current`.", "Load `plinth.js` for the sliding indicator and arrow keys."],
      dont: ["No more than five segments.", "No borders under tabs; the indicator is enough.", "No icons without words in tabs."],
      rules: [1, 4, 10, 11],
    },
    examples: [
      {
        label: "Segmented",
        html: `<div class="segmented" role="tablist" aria-label="Project">
  <button class="segment" role="tab" aria-selected="true">Files <span class="count">24</span></button>
  <button class="segment" role="tab" aria-selected="false">Activity</button>
  <button class="segment" role="tab" aria-selected="false">${I("gear")}Settings</button>
</div>`,
      },
      {
        label: "Radio group",
        html: `<div class="segmented">
  <label class="segment"><input type="radio" name="range" checked>Day</label>
  <label class="segment"><input type="radio" name="range">Week</label>
  <label class="segment"><input type="radio" name="range">Month</label>
</div>`,
      },
      {
        label: "Links",
        html: `<nav class="segmented" aria-label="Views">
  <a class="segment" href="#list" aria-current="page">List</a>
  <a class="segment" href="#board">Board</a>
</nav>`,
      },
      {
        label: "Tabs with panels",
        html: `<div class="stack">
  <div class="tabs" role="tablist" aria-label="Project">
    <button class="tab" role="tab" aria-selected="true" aria-controls="p-overview">Overview</button>
    <button class="tab" role="tab" aria-selected="false" aria-controls="p-activity">Activity <span class="count">12</span></button>
    <button class="tab" role="tab" aria-selected="false" aria-controls="p-members">Members</button>
  </div>
  <div class="tab-panel meta" id="p-overview">Atlas has 214 files and 12 members.</div>
  <div class="tab-panel meta" id="p-activity" hidden>12 edits today, 9 by Lena Novak.</div>
  <div class="tab-panel meta" id="p-members" hidden>Lena Novak and Kenji Tanaka.</div>
</div>`,
      },
    ],
  },
  {
    slug: "status",
    name: "Status and labels",
    lede: "Green done, orange waiting, red failed,\neach with a text label.",
    layers: ["components.badge", "components.avatar"],
    leads: ["Status"],
    guide: {
      sizes: [["Badge", "pill, 6 × 10 padding, 12 at 450, 6 dot"], ["Tag", "radius 4, 2 × 6 padding, 12"], ["Dot", "8 circle"], ["Key", "20 tall, radius 5, 12"], ["Avatar", "28, small 20, large 40"]],
      do: ["Green done, orange waiting, red failed, live running.", "Always pair a tone with a word.", "Use tags for kinds and deltas, badges for state.", "Stack avatars when more than one person is involved."],
      dont: ["No colour for decoration or brand.", "No dot alone to carry meaning.", "No badges as buttons."],
      rules: [5, 7, 9],
    },
    examples: [
      {
        label: "Badges",
        html: `<div class="cluster">
  <span class="badge tone-green">Done</span>
  <span class="badge tone-orange">Waiting</span>
  <span class="badge tone-red">Failed</span>
  <span class="badge tone-live">Running</span>
  <span class="badge">Draft</span>
</div>`,
      },
      {
        label: "Tags",
        html: `<div class="cluster">
  <span class="tag">pdf</span>
  <span class="tag">${I("folder")}shared</span>
  <span class="tag tone-green">+12%</span>
  <span class="tag tone-orange">beta</span>
  <span class="tag tone-red">−4%</span>
</div>`,
      },
      {
        label: "Dots and keys",
        html: `<div class="cluster">
  <span class="dot tone-green"></span>
  <span class="dot tone-orange"></span>
  <span class="dot tone-red"></span>
  <span class="dot tone-live"></span>
  <span class="kbd">⌘K</span>
  <span class="kbd">esc</span>
</div>`,
      },
      {
        label: "Avatars",
        html: `<div class="cluster">
  <span class="avatar avatar-lg">AO</span>
  <span class="avatar">LN</span>
  <span class="avatar avatar-sm">KT</span>
  <span class="avatar-stack"><span class="avatar">AO</span><span class="avatar">LN</span><span class="avatar">KT</span></span>
  <span class="skeleton avatar"></span>
</div>`,
      },
    ],
  },
  {
    slug: "data",
    name: "Cards and tables",
    lede: "Grey surfaces, hairline rows,\nnumbers in tabular figures.",
    layers: ["components.card", "components.table"],
    leads: ["Cards", "Table"],
    guide: {
      sizes: [["Card", "radius 10, `--bg-2`, body 12"], ["Card header", "44 tall, 12 sides, 14 title"], ["List row", "40 tall; key and value 32"], ["Table", "head 36 at 12; cells 14, 10 vertical, 6 apart"], ["Stat", "22 at 500, 12 caption"]],
      do: ["Prefer a list with hairlines over a grid of cards.", "Right-align numbers and give them `.num`.", "Wrap wide tables in `.table-scroll`.", "Let a whole card be the link with `a.card`."],
      dont: ["Never nest cards.", "No bordered boxes; the card is a `--bg-2` surface.", "No zebra stripes; hairlines only between rows."],
      rules: [1, 3, 4, 12],
    },
    examples: [
      {
        label: "Card",
        html: `<div class="card">
  <div class="card-header"><span class="card-title">Atlas</span><span class="badge tone-green">Active</span></div>
  <div class="card-body list">
    <div class="row"><span>Files</span><span class="num">214</span></div>
    <div class="row"><span>Storage used</span><span class="num">4.2 GB</span></div>
    <div class="row"><span>Last edit</span><span>4 min ago</span></div>
  </div>
</div>`,
      },
      {
        label: "Card link",
        html: `<a class="card" href="#harbor">
  <div class="card-body stack stack-tight">
    <div class="spread"><strong class="label">Harbor</strong><span class="badge tone-orange">In review</span></div>
    <p class="meta">Waiting for Kenji Tanaka to approve the brief.</p>
  </div>
</a>`,
      },
      {
        label: "List",
        html: `<div class="list">
  <a class="list-item" href="#report">${I("file")}<span class="list-item-text">Quarterly report</span><span class="list-item-meta">2 h</span></a>
  <a class="list-item" href="#guidelines">${I("file")}<span class="list-item-text">Brand guidelines</span><span class="list-item-meta">Yesterday</span></a>
  <a class="list-item" href="#members">${I("users")}<span class="list-item-text">Members</span><span class="list-item-meta">Mon</span></a>
</div>`,
      },
      {
        label: "Stats",
        html: `<div class="cluster" style="gap: var(--space-10)">
  <div class="stat"><strong>99.9%</strong><span>Uptime this month</span></div>
  <div class="stat"><strong>1,284</strong><span>Active members</span></div>
</div>`,
      },
      {
        label: "Table",
        wide: true,
        html: `<div class="table-scroll">
  <table class="table">
    <thead><tr><th>Member</th><th>Role</th><th>Status</th><th class="num">Storage</th></tr></thead>
    <tbody>
      <tr><td>Amara Okafor</td><td>Admin</td><td><span class="badge tone-green">Active</span></td><td class="num">18.4 GB</td></tr>
      <tr><td>Lena Novak</td><td>Editor</td><td><span class="badge tone-orange">Invited</span></td><td class="num">9.8 GB</td></tr>
      <tr><td>Kenji Tanaka</td><td>Viewer</td><td><span class="badge tone-red">Suspended</span></td><td class="num">2.1 GB</td></tr>
    </tbody>
  </table>
</div>`,
      },
    ],
  },
  {
    slug: "navigation",
    name: "Navigation",
    lede: "Sidebar, breadcrumbs, pagination.\nThe current item has aria-current.",
    layers: ["components.nav"],
    leads: ["Navigation"],
    guide: {
      sizes: [["Sidebar", "272 wide, padding 8, 16 between groups"], ["Nav item", "4 × 8 padding, radius 7, 14 at 400"], ["Nav label", "12, `--ink-3`"], ["Breadcrumbs", "13, 6 apart, 12 chevron"], ["Pagination", "24 squares, radius 7, 12"]],
      do: ["Mark the current page with `aria-current=\"page\"`.", "Group sidebar items under a `.nav-label`.", "Keep counts and live dots at the end of a row.", "Use breadcrumbs from the second level down."],
      dont: ["No active state drawn with a border or bar.", "No more than one level of nesting in the sidebar.", "No icons without labels in the sidebar."],
      rules: [1, 4, 11],
    },
    examples: [
      {
        label: "Nav",
        html: `<nav class="nav" aria-label="Main">
  <a class="nav-item" href="#home" aria-current="page">${I("house")}<span>Home</span></a>
  <a class="nav-item" href="#inbox">${I("inbox")}<span>Inbox</span><span class="count">3</span></a>
  <div class="nav-label">Projects</div>
  <a class="nav-item" href="#atlas">${I("folder")}<span>Atlas</span><span class="dot tone-live"></span></a>
  <a class="nav-item" href="#harbor">${I("folder")}<span>Harbor</span></a>
</nav>`,
      },
      {
        label: "Breadcrumbs",
        html: `<ol class="breadcrumbs" aria-label="Breadcrumb">
  <li><a href="#workspace">Workspace</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><span aria-current="page">Atlas</span></li>
</ol>`,
      },
      {
        label: "Pagination",
        html: `<nav class="pagination" aria-label="Pages">
  <button class="btn btn-icon btn-sm" aria-label="Previous">${I("left")}</button>
  <a href="#1">1</a><a href="#2" aria-current="page">2</a><a href="#3">3</a><span class="gap">…</span><a href="#9">9</a>
  <button class="btn btn-icon btn-sm" aria-label="Next">${I("right")}</button>
</nav>`,
      },
      {
        label: "Sidebar",
        wide: true,
        html: `<aside class="sidebar" style="height: auto; position: static; width: 240px">
  <nav class="nav" aria-label="Workspace">
    <a class="nav-item" href="#home" aria-current="page">${I("house")}<span>Home</span></a>
    <a class="nav-item" href="#calendar">${I("calendar")}<span>Calendar</span></a>
  </nav>
  <nav class="nav" aria-label="Projects">
    <div class="nav-label">Projects</div>
    <a class="nav-item" href="#atlas">${I("folder")}<span>Atlas</span><span class="count">24</span></a>
  </nav>
</aside>`,
      },
    ],
  },
  {
    slug: "overlays",
    name: "Dialogs and menus",
    lede: "Native dialog and popover.\nShadow instead of border.",
    layers: ["components.overlay"],
    leads: ["Dialog", "Menu"],
    guide: {
      sizes: [["Dialog", "radius 16, padding 20, max 440, large 640"], ["Sheet", "400 wide, radius 16, padding 20"], ["Popover", "radius 12, padding 12, max 320"], ["Menu", "radius 10, padding 4, min 170"], ["Menu item", "radius 6, 4 × 8 padding, 14 at 400"]],
      do: ["Use native `<dialog>` and `popover`.", "Title, one line of text, then actions on the right.", "Close on Esc and on a click outside (`closedby=\"any\"`).", "Anchor menus to their trigger; `plinth.js` flips them when short of room."],
      dont: ["No borders around overlays; use `--shadow-overlay`.", "No dialog for something a menu or popover can do.", "No more than one primary action in a dialog."],
      rules: [1, 4, 6, 10, 11],
    },
    examples: [
      {
        label: "Dialog",
        wide: true,
        html: `<div class="dialog">
  <button class="btn btn-icon btn-sm dialog-close" aria-label="Close">${I("x")}</button>
  <h2 class="dialog-title">Delete file?</h2>
  <p class="dialog-text">“Q3 roadmap.pdf” will be removed for all 12 members.</p>
  <div class="actions"><button class="btn btn-text">Cancel</button><button class="btn btn-danger">Delete</button></div>
</div>`,
      },
      {
        label: "Open a dialog",
        html: `<button class="btn btn-primary" commandfor="rename" command="show-modal">Rename project</button>
<dialog class="dialog" id="rename" closedby="any" aria-labelledby="rename-title">
  <h2 class="dialog-title" id="rename-title">Rename project</h2>
  <p class="dialog-text">Shown in the sidebar.</p>
  <div class="dialog-body"><input class="input" value="Atlas" aria-label="Name"></div>
  <div class="actions"><button class="btn btn-text" commandfor="rename" command="close">Cancel</button><button class="btn btn-primary" commandfor="rename" command="close">Save</button></div>
</dialog>`,
      },
      {
        label: "Menu",
        html: `<div class="menu" role="menu" aria-label="File">
  <div class="menu-label">File</div>
  <button class="menu-item" role="menuitem">${I("edit")}<span>Rename</span><span class="kbd">R</span></button>
  <button class="menu-item" role="menuitemcheckbox" aria-checked="true">${I("eye")}<span>Show preview</span>${TICK}</button>
  <hr class="menu-separator">
  <button class="menu-item menu-item-danger" role="menuitem">${I("trash")}<span>Delete</span></button>
</div>`,
      },
      {
        label: "Open a menu",
        html: `<button class="btn" popovertarget="actions">Actions${CHEVRON}</button>
<div class="menu" id="actions" popover role="menu">
  <button class="menu-item" role="menuitem">${I("edit")}<span>Rename</span></button>
  <button class="menu-item" role="menuitem">${I("copy")}<span>Duplicate</span></button>
</div>`,
      },
      {
        label: "Popover",
        html: `<div class="popover">
  <div class="popover-title">Share project</div>
  <p class="meta">Anyone with the link can view Atlas.</p>
  <div class="input-group">${I("link")}<input class="input" value="example.com/s/8f2a" aria-label="Link"></div>
</div>`,
      },
      {
        label: "Open a sheet",
        html: `<button class="btn" commandfor="details" command="show-modal">File details</button>
<dialog class="sheet" id="details" closedby="any" aria-labelledby="details-title">
  <button class="btn btn-icon btn-sm dialog-close" commandfor="details" command="close" aria-label="Close">${I("x")}</button>
  <h2 class="dialog-title" id="details-title">Q3 roadmap.pdf</h2>
  <p class="dialog-text">Edited by Lena Novak at 09:41.</p>
  <div class="dialog-body list"><div class="row"><span>Size</span><span class="num">2.4 MB</span></div><div class="row"><span>Versions</span><span class="num">14</span></div></div>
</dialog>`,
      },
    ],
  },
  {
    slug: "feedback",
    name: "Feedback",
    lede: "Tooltips after 400ms, one toast at a time,\ninline alerts tinted by status.",
    layers: ["components.tooltip", "components.toast", "components.alert"],
    leads: ["Tooltips", "Feedback"],
    guide: {
      sizes: [["Tooltip", "radius 10, 6 × 10 padding, 12, after 400ms"], ["Cursor tip", "radius 7, 5 × 8 padding, 12 at 450, eased follow"], ["Toast", "pill, 8 × 14 padding, 14 at 450, max 384"], ["Alert", "radius 10, 10 × 12 padding, 13, 16 icon"]],
      do: ["Tooltips only for short, non-essential hints.", "Toasts confirm and offer one action, usually Undo.", "Alerts stay until the problem is gone.", "Tone the alert by status and keep the icon."],
      dont: ["No important information only in a tooltip.", "No stacks of toasts; one at a time.", "No alerts for success that a toast can say."],
      rules: [1, 7, 10, 12],
    },
    examples: [
      {
        label: "Tooltips",
        html: `<div class="cluster">
  <button class="btn" data-tip="Members only">Hover tip</button>
  <button class="btn" data-tip="Below the button" data-tip-side="bottom">Bottom tip</button>
  <span class="tooltip">Copied</span>
</div>`,
      },
      {
        label: "Cursor tips",
        html: `<div class="cluster">
  <button class="btn" data-cursor="Follows the cursor">Hover me</button>
  <button class="btn" data-cursor="Coming soon" data-cursor-tone="ink">Ink tip</button>
</div>`,
      },
      {
        label: "Toast",
        fit: true,
        html: `<div class="stack">
  <div class="toast">Saved <button class="btn btn-text">Undo</button></div>
  <button class="btn" onclick="Plinth.toast('Changes saved', { action: 'Undo' })">Show a toast</button>
</div>`,
      },
      {
        label: "Alerts",
        wide: true,
        html: `<div class="stack stack-tight">
  <div class="alert" role="status">${I("info")}<div>Scheduled maintenance on <strong>Sunday</strong>, 02:00 to 03:00 UTC.</div></div>
  <div class="alert tone-green" role="status">${I("check")}<div>Export finished.</div></div>
  <div class="alert tone-orange" role="status">${I("warn")}<div><strong>Storage at 80%.</strong> Upgrade to keep uploading.</div><button class="btn btn-sm">Upgrade</button></div>
  <div class="alert tone-red" role="alert">${I("alert")}<div>Upload failed: the file is over 2 GB.</div></div>
</div>`,
      },
    ],
  },
  {
    slug: "progress",
    name: "Progress and empty",
    lede: "A bar for known progress, a spinner for unknown,\nan empty state with one action.",
    layers: ["components.progress", "components.empty"],
    leads: ["Feedback"],
    guide: {
      sizes: [["Progress", "4 tall, pill, `--fill-2` track"], ["Spinner", "14, inherits colour"], ["Skeleton", "12 tall, radius 4, shimmers"], ["Empty", "40 × 16 padding, 20 icon, 14 title at 500, 13 text"]],
      do: ["Show a value when you know it; leave it off when you don't.", "Use skeletons shaped like the content they replace.", "Empty states say what is missing and give one action.", "Use `.typing` while an agent writes."],
      dont: ["No spinners for more than a few seconds without words.", "No illustrations in empty states.", "No empty cards waiting to be filled."],
      rules: [3, 10, 12],
    },
    examples: [
      {
        label: "Progress",
        html: `<div class="stack">
  <div class="spread meta"><span>Uploading files</span><span class="num">64%</span></div>
  <progress class="progress" value="64" max="100" aria-label="Upload"></progress>
  <progress class="progress" aria-label="Loading"></progress>
</div>`,
      },
      {
        label: "Spinner and typing",
        fit: true,
        html: `<div class="stack">
  <div class="cluster"><span class="spinner"></span><span class="meta">Loading</span></div>
  <span class="typing"><span></span></span>
  <button class="btn" aria-busy="true"><span class="spinner"></span>Saving</button>
</div>`,
      },
      {
        label: "Skeleton",
        html: `<div class="cluster" style="align-items: flex-start; flex-wrap: nowrap; width: 100%">
  <span class="skeleton avatar"></span>
  <div class="stack stack-tight" style="flex: 1">
    <span class="skeleton" style="width: 72%"></span>
    <span class="skeleton" style="width: 100%"></span>
    <span class="skeleton" style="width: 48%"></span>
  </div>
</div>`,
      },
      {
        label: "Empty",
        wide: true,
        html: `<div class="empty">
  <span class="empty-icon">${I("inbox")}</span>
  <strong>No files yet</strong>
  <p>Files uploaded to Atlas appear here.</p>
  <button class="btn btn-sm btn-primary">Upload file</button>
</div>`,
      },
    ],
  },
  {
    slug: "disclosure",
    name: "Disclosure and code",
    lede: "Native details, animated with interpolate-size.\nCode in the system font.",
    layers: ["components.disclosure", "components.code"],
    leads: ["Disclosure", "Code"],
    guide: {
      sizes: [["Accordion row", "44 tall, 14 at 450, hairline between"], ["Disclosure", "13, 12 chevron, 18 indent"], ["Code block", "radius 10, 12 type, 20 line, 12 padding"], ["Copy button", "24, radius 6 inside a 10 block inset 4"], ["Inline code", "radius 4, 1 × 5 padding, 0.88em"]],
      do: ["Use an accordion for FAQs and settings groups.", "Use a disclosure for tool calls and raw output.", "Keep code in the system font; tint with `.k`, `.s`, `.c`.", "Give every code block a copy button."],
      dont: ["No monospace fonts.", "No borders around code.", "No nested accordions."],
      rules: [1, 4, 10, 11],
    },
    examples: [
      {
        label: "Accordion",
        html: `<div class="accordion">
  <details open><summary>Who can edit a project?</summary><p>Owners and editors.</p></details>
  <details><summary>Who can see files?</summary><p>Everyone in the workspace.</p></details>
  <details><summary>Can I export?</summary><p>Yes, as PDF or CSV.</p></details>
</div>`,
      },
      {
        label: "Disclosure",
        html: `<details class="disclosure" open>
  <summary>Called <code>list_changes</code></summary>
  <pre class="code">list_changes("atlas", since="2026-12-14")</pre>
</details>`,
      },
      {
        label: "Code block",
        html: `<div class="code-block">
  <div class="code-header"><span>files.js</span><button class="btn btn-icon btn-sm" aria-label="Copy">${I("copy")}</button></div>
  <pre class="code"><span class="k">const</span> files = list(<span class="s">"atlas"</span>) <span class="c">// newest first</span></pre>
</div>`,
      },
      {
        label: "Inline code",
        html: `<p class="body">Run <code>export --all</code> to export every project, or <code>export atlas</code> for one.</p>`,
      },
    ],
  },
  {
    slug: "agent",
    name: "Agent",
    lede: "Messages, tool steps and a composer.\nUser messages right-aligned on a fill.",
    layers: ["components.agent"],
    leads: ["Agent"],
    guide: {
      sizes: [["Composer", "radius 12, 12 × 14 padding, 14 text, `--fill-1`, ring on focus"], ["Send", "24 icon button, 12 from the corner"], ["User message", "radius 12, 8 × 12 padding, `--fill-1`, max 85%"], ["Step", "13, 22 indent, 12 status icon"], ["Thread", "12 between messages"]],
      do: ["Right-align the user, leave the agent full width.", "Show each tool call as a step: done, running or failed.", "Put copy and retry in `.msg-actions` under the reply.", "Keep one composer per screen, at the bottom."],
      dont: ["No chat bubbles for the agent.", "No borders or shadow around the composer; it is a field like any input.", "No coloured send button; it is ink."],
      rules: [1, 4, 7, 12],
    },
    examples: [
      {
        label: "Thread",
        wide: true,
        html: `<div class="thread">
  <div class="msg msg-user">Which files in Atlas changed this week?</div>
  <div class="msg">
    <div class="step step-done">Searched <code>files</code></div>
    <div class="step step-run">Reading version history</div>
    <div class="step step-fail">Fetch comments</div>
    <p>Three files changed: Q3 roadmap, Brand guidelines and Launch plan. Lena Novak made 9 of the 14 edits.</p>
    <div class="msg-actions"><button class="btn btn-icon" aria-label="Copy">${I("copy")}</button><button class="btn btn-icon" aria-label="Retry">${I("refresh")}</button></div>
    <div class="msg-meta">4.2s · 3 tools</div>
  </div>
</div>`,
      },
      {
        label: "Writing",
        html: `<div class="thread">
  <div class="msg msg-user">And last week?</div>
  <div class="msg"><span class="typing"><span></span></span></div>
</div>`,
      },
      {
        label: "Composer",
        html: `<form class="composer" onsubmit="return false">
  <textarea placeholder="Ask the agent…" aria-label="Message"></textarea>
  <button class="btn btn-icon btn-sm btn-primary" aria-label="Send">${I("up")}</button>
</form>`,
      },
      {
        label: "Composer with tools",
        wide: true,
        html: `<form class="composer" onsubmit="return false">
  <textarea placeholder="Ask the agent…" aria-label="Message"></textarea>
  <div class="composer-tools"><button class="btn btn-icon btn-sm" type="button" aria-label="Attach">${I("clip")}</button><button class="btn btn-icon btn-sm" type="button" aria-label="Voice">${I("mic")}</button></div>
  <button class="btn btn-icon btn-sm btn-primary" aria-label="Send">${I("up")}</button>
</form>`,
      },
    ],
  },
  {
    slug: "layout",
    name: "Layout",
    lede: "Page widths of 430, 578, 840 and 1200.\nGaps of 4 to 12, 40 between sections.",
    layers: ["layout", "components.separator"],
    leads: ["Spacing and layout"],
    guide: {
      sizes: [["Page", "840 wide, 24 top, 28 sides, 96 bottom"], ["Widths", "narrow 430, copy 578, page 840, wide 1200"], ["Section", "40 apart, header row 40 with a hairline"], ["Stack", "12, tight 6, loose 24"], ["Cluster", "8, wraps"], ["Setting row", "56 tall, 12 to its control"]],
      do: ["One title and one primary action per page.", "Use the primitives before writing layout CSS.", "Keep a screen to two text sizes plus the title.", "Use hairlines only between rows."],
      dont: ["No padding beyond the scale.", "No grids of cards where a list would do.", "No raw pixel values in your own layout CSS."],
      rules: [1, 2, 3],
    },
    examples: [
      {
        label: "Page header",
        wide: true,
        html: `<header class="page-header" style="margin: 0; width: 100%">
  <div><h1 class="title">Projects</h1><p class="page-description">Every project in this workspace.</p></div>
  <button class="btn btn-primary">${I("plus")}New project</button>
</header>`,
      },
      {
        label: "Stack and cluster",
        html: `<div class="stack">
  <div class="spread"><strong class="label">Atlas</strong><span class="badge tone-green">Active</span></div>
  <hr class="divider">
  <div class="cluster"><span class="tag">design</span><span class="tag">q3</span><span class="tag">shared</span></div>
</div>`,
      },
      {
        label: "Settings",
        wide: true,
        html: `<section class="section" style="width: 100%">
  <div class="section-header"><h2 class="section-title">Notifications</h2><button class="btn btn-sm">Reset</button></div>
  <div class="list">
    <div class="setting"><div><div class="setting-title">Email on mentions</div><div class="setting-hint">Sent when someone mentions you.</div></div><input class="switch" type="checkbox" role="switch" checked aria-label="Email on mentions"></div>
    <div class="setting"><div><div class="setting-title">Weekly summary</div><div class="setting-hint">Every Monday at 9:00.</div></div><select class="input" style="width: 120px" aria-label="Day"><option>Monday</option><option>Friday</option></select></div>
  </div>
</section>`,
      },
      {
        label: "Grid",
        html: `<div class="grid" style="width: 100%; grid-template-columns: repeat(2, minmax(0, 1fr))">
  <div class="card"><div class="card-body"><div class="stat"><strong>214</strong><span>Files</span></div></div></div>
  <div class="card"><div class="card-body"><div class="stat"><strong>12</strong><span>Members</span></div></div></div>
</div>`,
      },
    ],
  },
  {
    slug: "foundations",
    name: "Foundations",
    lede: "7 radii, 12 spacing steps,\ntext from 10 to 28px.",
    layers: ["tokens", "base"],
    leads: ["Tokens", "Typography", "Motion", "Icons"],
    guide: {
      sizes: [["Type", "28 title, 22 heading, 14 label, 14 body, 13 meta, 12 caption"], ["Weights", "400, 450, 500"], ["Radius", "4, 5, 7, 10, 12, 16"], ["Space", "2, 4, 6, 8, 12, 16, 20, 24, 28, 40, 64, 96"], ["Motion", "120 exit, 180 fade, 260 fold, 400 sheet; no overshoot"]],
      do: ["Take every colour, size, radius and duration from a token.", "Use weight before size for emphasis.", "Set `data-theme` on `<html>` or follow the system.", "Override `--font` on `:root` to rebrand."],
      dont: ["No hex values in your CSS.", "No weights above 500.", "No brand colour; the primary is ink."],
      rules: [2, 3, 8, 9, 10],
    },
    examples: [
      {
        label: "Type",
        wide: true,
        html: `<div class="stack stack-tight">
  <div class="title">Atlas redesign</div>
  <div class="heading">Files by owner</div>
  <div class="label">Q3 roadmap</div>
  <p class="body">Edited by three members this week.</p>
  <p class="meta">Updated 4 min ago</p>
  <p class="caption">Owned by Lena Novak</p>
</div>`,
      },
      {
        label: "Surfaces",
        html: `<div class="list">
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--bg); box-shadow: inset 0 0 0 1px var(--line)"></span><span>--bg</span></span><span class="caption">page</span></div>
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--bg-2)"></span><span>--bg-2</span></span><span class="caption">grouped</span></div>
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--fill-1)"></span><span>--fill-1</span></span><span class="caption">input</span></div>
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--fill-2)"></span><span>--fill-2</span></span><span class="caption">hover</span></div>
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--fill-3)"></span><span>--fill-3</span></span><span class="caption">pressed</span></div>
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--primary)"></span><span>--primary</span></span><span class="caption">primary</span></div>
</div>`,
      },
      {
        label: "Ink and status",
        html: `<div class="stack stack-tight">
  <span style="color: var(--ink)">Ink for text</span>
  <span style="color: var(--ink-2)">Ink 2 for secondary text</span>
  <span style="color: var(--ink-3)">Ink 3 for hints</span>
  <div class="cluster"><span class="badge tone-green">Done</span><span class="badge tone-orange">Waiting</span><span class="badge tone-red">Failed</span></div>
</div>`,
      },
      {
        label: "Radius",
        wide: true,
        html: `<div class="cluster" style="gap: var(--space-5)">
  <span class="tag">4 well</span>
  <span class="kbd">5</span>
  <button class="btn">7 control</button>
  <span class="segmented"><span class="segment" aria-selected="true">10 − 2</span></span>
  <span class="badge">pill</span>
</div>`,
      },
    ],
  },
]

const UPDOWN = `<svg aria-hidden="true"><use href="#i-updown"/></svg>`
const calendarDays = ({ selected = [], range = null, today = 23, disabled = [] } = {}) => {
  const head = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => `<span class="calendar-weekday" aria-hidden="true">${d}</span>`).join("")
  const cells = [`<button class="calendar-day calendar-outside" tabindex="-1">30</button>`]
  for (let d = 1; d <= 31; d++) {
    const cls = ["calendar-day"]
    const attrs = []
    if (range) {
      if (d === range[0]) cls.push("calendar-range-start")
      if (d === range[1]) cls.push("calendar-range-end")
      if (d > range[0] && d < range[1]) cls.push("calendar-range")
      if (d === range[0] || d === range[1]) attrs.push('aria-selected="true"')
    }
    if (selected.includes(d)) attrs.push('aria-selected="true"')
    if (d === today) attrs.push('aria-current="date"')
    if (disabled.includes(d)) attrs.push("disabled")
    cells.push(`<button class="${cls.join(" ")}" ${attrs.join(" ")} aria-label="December ${d}, 2026">${d}</button>`)
  }
  for (let d = 1; d <= 3; d++) cells.push(`<button class="calendar-day calendar-outside" tabindex="-1">${d}</button>`)
  return `<div class="calendar-grid">\n    ${head}\n    ${cells.join("\n    ")}\n  </div>`
}
const calendarHeader = (title = "December 2026") => `<div class="calendar-header">
    <span>${title}</span>
    <button class="btn btn-icon btn-sm" aria-label="Previous month">${I("left")}</button>
    <button class="btn btn-icon btn-sm" aria-label="Next month">${I("right")}</button>
  </div>`

window.FAMILIES.push(
  {
    slug: "sidebar",
    block: true,
    name: "Sidebar",
    lede: "Workspace, search, groups and a footer\non a 272px grouped column.",
    layers: ["blocks.sidebar"],
    leads: ["Sidebar blocks"],
    guide: {
      sizes: [["Width", "272, rail 44"], ["Padding", "8, groups 16 apart"], ["Workspace", "28 tall, mark 20 at radius 3 (7 − 4)"], ["Items", "28 tall, 4 × 8, radius 7"], ["Group label", "12 at 450, chevron and action on hover"], ["Tree", "13 text, indent 16, chevron 12"]],
      do: ["Open with the workspace switcher, then search, then the groups.", "Fold groups with `details.nav-group`; they animate.", "Show shortcuts with a `.kbd` that appears on hover.", "Put the account and one note in `.sidebar-footer`.", "Collapse with `data-sidebar-toggle`; give rail items a `data-tip`."],
      dont: ["No icons without a label outside the rail.", "No more than one note in the footer.", "No borders between the sidebar and the page; the fill separates them.", "No nesting deeper than one `.nav-sub`."],
      rules: [1, 3, 4, 10, 11],
    },
    examples: [
      {
        label: "App sidebar",
        html: `<aside class="sidebar" id="demo-sidebar">
  <div class="sidebar-header">
    <button class="workspace"><span class="workspace-mark">A</span><span>Atlas</span>${UPDOWN}</button>
    <button class="btn btn-icon btn-sm" data-sidebar-toggle aria-expanded="true" aria-label="Collapse sidebar">${I("panel")}</button>
  </div>
  <button class="search-trigger">${I("search")}<span>Search</span><span class="kbd">⌘K</span></button>
  <nav class="nav">
    <a class="nav-item" href="#" aria-current="page" data-tip="Home">${I("house")}<span>Home</span></a>
    <a class="nav-item" href="#" data-tip="Inbox">${I("inbox")}<span>Inbox</span><span class="count">4</span></a>
    <a class="nav-item" href="#" data-tip="Files">${I("folder")}<span>Files</span><span class="kbd">G F</span></a>
  </nav>
  <details class="nav-group" open>
    <summary>Projects<button class="btn btn-icon btn-sm nav-action" aria-label="New project">${I("plus")}</button></summary>
    <nav class="nav">
      <a class="nav-item" href="#" data-tip="Q3 roadmap"><span class="dot tone-live"></span><span>Q3 roadmap</span></a>
      <a class="nav-item" href="#" data-tip="Brand refresh"><span class="dot"></span><span>Brand refresh</span></a>
    </nav>
  </details>
  <div class="sidebar-footer">
    <div class="sidebar-note"><strong>Storage</strong><progress class="progress" value="82" max="100"></progress>16.4 of 20 GB used</div>
    <button class="nav-item" data-tip="Lena Novak"><span class="avatar avatar-sm">LN</span><span>Lena Novak</span>${UPDOWN}</button>
  </div>
</aside>`,
      },
      {
        label: "Rail",
        html: `<aside class="sidebar sidebar-rail">
  <div class="sidebar-header">
    <button class="workspace" aria-label="Atlas"><span class="workspace-mark">A</span></button>
  </div>
  <nav class="nav">
    <a class="nav-item" href="#" aria-current="page" aria-label="Home" data-tip="Home">${I("house")}</a>
    <a class="nav-item" href="#" aria-label="Inbox" data-tip="Inbox">${I("inbox")}</a>
    <a class="nav-item" href="#" aria-label="Files" data-tip="Files">${I("folder")}</a>
    <a class="nav-item" href="#" aria-label="Members" data-tip="Members">${I("users")}</a>
  </nav>
  <div class="sidebar-footer">
    <a class="nav-item" href="#" aria-label="Settings" data-tip="Settings">${I("gear")}</a>
    <button class="nav-item" aria-label="Lena Novak" data-tip="Lena Novak"><span class="avatar avatar-sm">LN</span></button>
  </div>
</aside>`,
      },
      {
        label: "Groups",
        html: `<div class="stack stack-tight s-fit-side">
  <details class="nav-group" open>
    <summary>Favourites<button class="btn btn-icon btn-sm nav-action" aria-label="Add favourite">${I("plus")}</button></summary>
    <nav class="nav">
      <a class="nav-item" href="#">${I("star")}<span>Pricing review</span><span class="kbd">1</span></a>
      <a class="nav-item" href="#">${I("star")}<span>Hiring plan</span><span class="kbd">2</span></a>
    </nav>
  </details>
  <details class="nav-group">
    <summary>Archive</summary>
    <nav class="nav">
      <a class="nav-item" href="#">${I("file")}<span>2025 retro</span></a>
    </nav>
  </details>
</div>`,
      },
      {
        label: "Nested",
        html: `<nav class="nav s-fit-side">
  <a class="nav-item" href="#">${I("users")}<span>Members</span><span class="count">12</span></a>
  <a class="nav-item" href="#">${I("gear")}<span>Settings</span></a>
  <div class="nav nav-sub">
    <a class="nav-item" href="#">General</a>
    <a class="nav-item" href="#" aria-current="page">Billing</a>
    <a class="nav-item" href="#">Security</a>
  </div>
</nav>`,
      },
      {
        label: "Tree",
        html: `<div class="tree s-fit-side" role="tree">
  <details open>
    <summary class="tree-item">${I("folder")}<span>atlas</span></summary>
    <div class="tree">
      <details open>
        <summary class="tree-item">${I("folder")}<span>reports</span><span class="count">3</span></summary>
        <div class="tree">
          <a class="tree-item" href="#" aria-current="page">${I("file")}<span>q3-summary.md</span></a>
          <a class="tree-item" href="#">${I("table")}<span>revenue.csv</span></a>
        </div>
      </details>
      <details>
        <summary class="tree-item">${I("folder")}<span>assets</span></summary>
        <div class="tree"><a class="tree-item" href="#">${I("image")}<span>cover.png</span></a></div>
      </details>
      <a class="tree-item" href="#">${I("file")}<span>README.md</span></a>
    </div>
  </details>
</div>`,
      },
    ],
  },
  {
    slug: "cards",
    block: true,
    name: "Card blocks",
    lede: "Metrics, sections, hover controls\nand option cards on one grey surface.",
    layers: ["blocks.card"],
    leads: ["Card blocks"],
    guide: {
      sizes: [["Card", "radius 10, padding 12, header 44"], ["Sections", "12 padding, a hairline between"], ["Metric", "13 label, 22 value at 500, 12 delta"], ["Spark", "24 tall, 2 between bars"], ["Options", "track 2 at radius 10, options at 8"], ["Identity", "avatar 28 with 14 name and 12 meta"]],
      do: ["Group facts that belong together; one card per subject.", "Reveal edit controls with `.card-controls` on hover.", "Split a card with `.card-section`, never with nested cards.", "Pick plans or modes with `.options`: the selection rises like a segment.", "Keep metric deltas neutral; the arrow says the direction."],
      dont: ["No green or red deltas; colour means status.", "No cards inside cards.", "No borders around option cards; the raised fill marks the choice.", "No charts with axes in a card; a spark is enough."],
      rules: [1, 4, 7, 8, 12],
    },
    examples: [
      {
        label: "Metric",
        html: `<div class="card s-fit">
  <div class="card-body metric">
    <span class="metric-label">Active members</span>
    <span class="metric-value">1,284<span class="delta">${I("up")}4.2%</span></span>
    <div class="spark" aria-hidden="true"><i style="--v:0.3"></i><i style="--v:0.42"></i><i style="--v:0.36"></i><i style="--v:0.5"></i><i style="--v:0.46"></i><i style="--v:0.58"></i><i style="--v:0.52"></i><i style="--v:0.4"></i><i style="--v:0.55"></i><i style="--v:0.62"></i><i style="--v:0.6"></i><i style="--v:0.7"></i><i style="--v:0.66"></i><i style="--v:0.58"></i><i style="--v:0.72"></i><i style="--v:0.8"></i><i style="--v:0.74"></i><i style="--v:0.86"></i><i style="--v:0.78"></i><i style="--v:0.9"></i><i style="--v:0.84"></i><i style="--v:0.95"></i><i style="--v:0.88"></i><i style="--v:1"></i></div>
  </div>
</div>`,
      },
      {
        label: "Metrics strip",
        wide: true,
        html: `<div class="metrics">
  <div class="metric"><span class="metric-label">Requests</span><span class="metric-value">48.2k<small>/ day</small></span><span class="delta">${I("up")}12% vs last week</span></div>
  <div class="metric"><span class="metric-label">Median latency</span><span class="metric-value">184<small>ms</small></span><span class="delta">${I("arrowdown")}9 ms</span></div>
  <div class="metric"><span class="metric-label">Error rate</span><span class="metric-value">0.08%</span><span class="delta">${I("minus")}No change</span></div>
</div>`,
      },
      {
        label: "Hover controls",
        html: `<div class="card s-fit">
  <div class="card-header">
    <div class="identity"><span class="avatar">AO</span><div class="identity-text"><span class="identity-name">Amara Okafor</span><span class="identity-meta">Design lead</span></div></div>
    <div class="card-controls">
      <button class="btn btn-icon btn-sm" aria-label="Message">${I("mail")}</button>
      <button class="btn btn-icon btn-sm" aria-label="More">${I("dots")}</button>
    </div>
  </div>
  <div class="card-body list">
    <div class="row"><span>Projects</span><span class="num">7</span></div>
    <div class="row"><span>Last active</span><span>4 min ago</span></div>
  </div>
  <div class="card-footer"><span>Joined March 2024</span><span class="badge tone-green">Active</span></div>
</div>`,
      },
      {
        label: "Sections",
        html: `<div class="card s-fit">
  <div class="card-header"><span class="card-title">Q3 roadmap</span><span class="badge tone-orange">In review</span></div>
  <div class="card-section">
    <div class="card-section-title">Owner</div>
    <div class="identity"><span class="avatar avatar-sm">KT</span><span class="identity-name">Kenji Tanaka</span></div>
  </div>
  <div class="card-section">
    <div class="card-section-title">Next</div>
    <div class="list">
      <div class="row"><span>Pricing page copy</span><span>Fri</span></div>
      <div class="row"><span>Board review</span><span>Oct 14</span></div>
    </div>
  </div>
</div>`,
      },
      {
        label: "Options",
        html: `<fieldset class="options s-fit-option" aria-label="Plan">
  <label class="option"><input class="radio" type="radio" name="plan"><span class="option-text"><span class="option-title">Starter</span><span class="option-hint">3 members, 5 GB</span></span><span class="option-meta">Free</span></label>
  <label class="option"><input class="radio" type="radio" name="plan" checked><span class="option-text"><span class="option-title">Team</span><span class="option-hint">Unlimited members, 1 TB</span></span><span class="option-meta">$12 / seat</span></label>
  <label class="option"><input class="radio" type="radio" name="plan" disabled><span class="option-text"><span class="option-title">Enterprise</span><span class="option-hint">Talk to sales</span></span></label>
</fieldset>`,
      },
      {
        label: "Option row",
        html: `<fieldset class="options options-row s-fit-option" aria-label="Appearance">
  <label class="option"><input class="radio" type="radio" name="look"><span class="option-text"><span class="option-title">Light</span><span class="option-hint">Always</span></span></label>
  <label class="option"><input class="radio" type="radio" name="look"><span class="option-text"><span class="option-title">Dark</span><span class="option-hint">Always</span></span></label>
  <label class="option"><input class="radio" type="radio" name="look" checked><span class="option-text"><span class="option-title">System</span><span class="option-hint">Automatic</span></span></label>
</fieldset>`,
      },
    ],
  },
  {
    slug: "toolbar",
    block: true,
    name: "Toolbar and selection",
    lede: "Search, filter chips and views in one row.\nA floating bar for what you selected.",
    layers: ["blocks.toolbar"],
    leads: ["Toolbar"],
    guide: {
      sizes: [["Toolbar", "28 controls, 8 apart"], ["Filter", "24 tall, remove 20 at radius 5 (7 − 2)"], ["Action bar", "radius 10, padding 4, buttons at 6"], ["Sort", "12 arrow, turns when it flips"], ["Check column", "16 box, 12 to the next cell"]],
      do: ["Order the row: search, filters, then views and the primary action at the end.", "Write filters as key and value: “Status is Active”.", "Show the action bar only while rows are selected.", "Sort with `th > button.sort` and say the order with `aria-sort`.", "Put the count first in the action bar and a clear button last."],
      dont: ["No more than one primary in the toolbar.", "No filter chips without a way to remove them.", "No action bar that stays when nothing is selected.", "No sort arrows on columns that cannot sort."],
      rules: [3, 4, 6, 10, 11],
    },
    examples: [
      {
        label: "Toolbar",
        wide: true,
        html: `<div class="stack">
  <div class="toolbar">
    <div class="input-group">${I("search")}<input class="input" placeholder="Search files" aria-label="Search files"></div>
    <button class="btn btn-ghost">${I("filter")}Filter</button>
    <div class="toolbar-end">
      <div class="segmented" role="tablist" aria-label="View">
        <button class="segment" role="tab" aria-selected="true">List</button>
        <button class="segment" role="tab" aria-selected="false">Board</button>
      </div>
      <button class="btn btn-primary">${I("upload")}Upload</button>
    </div>
  </div>
  <div class="filters">
    <span class="filter"><span>Status</span><span>is</span><button class="filter-value">Active</button><button class="filter-remove" aria-label="Remove status filter">${I("x")}</button></span>
    <span class="filter"><span>Owner</span><span>is</span><button class="filter-value">Lena Novak</button><button class="filter-remove" aria-label="Remove owner filter">${I("x")}</button></span>
    <span class="filter"><span>Type</span><span>is any of</span><button class="filter-value">pdf, csv</button><button class="filter-remove" aria-label="Remove type filter">${I("x")}</button></span>
  </div>
</div>`,
      },
      {
        label: "Selection",
        wide: true,
        html: `<div class="table-scroll" data-selection="files-bar">
  <table class="table">
    <thead><tr><th><input class="check" type="checkbox" data-select-all aria-label="Select all"></th><th>File</th><th>Owner</th><th class="num">Size</th></tr></thead>
    <tbody>
      <tr><td><input class="check" type="checkbox" data-select aria-label="Select Q3 summary.pdf"></td><td>Q3 summary.pdf</td><td>Amara Okafor</td><td class="num">2.4 MB</td></tr>
      <tr><td><input class="check" type="checkbox" data-select aria-label="Select revenue.csv"></td><td>revenue.csv</td><td>Lena Novak</td><td class="num">812 KB</td></tr>
      <tr><td><input class="check" type="checkbox" data-select aria-label="Select brand-kit.zip"></td><td>brand-kit.zip</td><td>Kenji Tanaka</td><td class="num">48.1 MB</td></tr>
    </tbody>
  </table>
</div>
<div class="action-bar" id="files-bar" hidden>
  <span class="action-bar-count" data-selection-count="selected">0 selected</span>
  <span class="divider-v"></span>
  <button class="btn btn-ghost btn-sm">${I("download")}Download</button>
  <button class="btn btn-ghost btn-sm">${I("share")}Share</button>
  <button class="btn btn-ghost btn-sm">${I("trash")}Delete</button>
  <button class="btn btn-icon btn-sm" data-selection-clear aria-label="Clear selection">${I("x")}</button>
</div>`,
      },
      {
        label: "Sortable",
        wide: true,
        html: `<table class="table">
  <thead><tr><th aria-sort="ascending"><button class="sort">Member</button></th><th><button class="sort">Role</button></th><th class="num"><button class="sort">Storage</button></th></tr></thead>
  <tbody>
    <tr><td>Amara Okafor</td><td>Admin</td><td class="num">18.4 GB</td></tr>
    <tr><td>Kenji Tanaka</td><td>Viewer</td><td class="num">2.1 GB</td></tr>
    <tr><td>Lena Novak</td><td>Editor</td><td class="num">9.8 GB</td></tr>
    <tr><td>Sofia Reyes</td><td>Editor</td><td class="num">640 MB</td></tr>
  </tbody>
</table>`,
      },
      {
        label: "Action bar",
        html: `<div class="action-bar action-bar-inline">
  <span class="action-bar-count">3 selected</span>
  <span class="divider-v"></span>
  <button class="btn btn-ghost btn-sm">Archive</button>
  <button class="btn btn-ghost btn-sm">Move</button>
  <button class="btn btn-icon btn-sm" aria-label="Clear selection">${I("x")}</button>
</div>`,
      },
      {
        label: "Filters",
        fit: true,
        html: `<div class="filters">
  <span class="filter">${I("calendar")}<span>Updated</span><button class="filter-value">Last 7 days</button><button class="filter-remove" aria-label="Remove date filter">${I("x")}</button></span>
  <span class="filter"><span>Label</span><span>is</span><button class="filter-value">urgent</button><button class="filter-remove" aria-label="Remove label filter">${I("x")}</button></span>
  <button class="btn btn-ghost btn-sm">${I("plus")}Add filter</button>
</div>`,
      },
    ],
  },
  {
    slug: "command",
    block: true,
    name: "Command palette",
    lede: "One field, every action.\nA highlight that glides between results.",
    layers: ["blocks.command"],
    leads: ["Command palette"],
    guide: {
      sizes: [["Palette", "560 wide, radius 10 like a menu, 12% from the top"], ["Search", "40 tall, 14 text, hairline below"], ["List", "padding 4, items 28 at radius 6 (10 − 4), as in a menu"], ["Group label", "12 at 450, as a menu label"], ["Footer", "40 tall like the search row, 12 hints with 20 keys"], ["Trigger", "28, key inset 4 at radius 3"]],
      do: ["Open it with `data-hotkey=\"k\"` on a `dialog.command`: ⌘K and Ctrl K.", "Group results under short labels: Suggestions, Pages, Actions.", "Add synonyms with `data-keywords` so search finds them.", "Show the shortcut of an action as a quiet `.kbd`.", "Keep an empty state that repeats the query back."],
      dont: ["No more than about eight results per group.", "No icons that repeat the label.", "No second search field on the page that does the same thing."],
      rules: [3, 4, 10, 11],
    },
    examples: [
      {
        label: "Palette",
        wide: true,
        html: `<div class="command">
  <div class="command-search">${I("search")}<input placeholder="Search or run a command" aria-label="Command"></div>
  <div class="command-list">
    <div class="command-group">
      <div class="command-label">Suggestions</div>
      <button class="command-item" data-keywords="add create">${I("plus")}<span>New project</span><span class="kbd">⌘N</span></button>
      <button class="command-item" data-keywords="people team">${I("users")}<span>Invite members</span></button>
      <button class="command-item" data-keywords="dark light appearance">${I("moon")}<span>Switch theme</span><span class="kbd">⌘⇧L</span></button>
    </div>
    <div class="command-group">
      <div class="command-label">Projects</div>
      <button class="command-item">${I("folder")}<span>Q3 roadmap</span><span class="command-meta">Amara Okafor</span></button>
      <button class="command-item">${I("folder")}<span>Brand refresh</span><span class="command-meta">Lena Novak</span></button>
      <button class="command-item">${I("folder")}<span>Hiring plan</span><span class="command-meta">Kenji Tanaka</span></button>
    </div>
    <div class="command-empty" hidden>No results. Try another word.</div>
  </div>
  <div class="command-footer"><span><span class="kbd">↑</span><span class="kbd">↓</span>to move</span><span><span class="kbd">↵</span>to open</span><span><span class="kbd">esc</span>to close</span></div>
</div>`,
      },
      {
        label: "Dialog",
        html: `<button class="search-trigger s-fit" commandfor="demo-command" command="show-modal">${I("search")}<span>Search</span><span class="kbd">⌘K</span></button>
<dialog class="command" id="demo-command" data-hotkey="k" closedby="any" aria-label="Command palette">
  <div class="command-search">${I("search")}<input placeholder="Search or run a command" aria-label="Command"></div>
  <div class="command-list">
    <div class="command-group">
      <div class="command-label">Go to</div>
      <button class="command-item">${I("house")}<span>Home</span><span class="kbd">G H</span></button>
      <button class="command-item">${I("inbox")}<span>Inbox</span><span class="kbd">G I</span></button>
      <button class="command-item">${I("gear")}<span>Settings</span><span class="kbd">G S</span></button>
    </div>
    <div class="command-group">
      <div class="command-label">Actions</div>
      <button class="command-item" data-keywords="create add">${I("plus")}<span>New file</span></button>
      <button class="command-item" data-keywords="link url">${I("link")}<span>Copy link to page</span></button>
      <button class="command-item" data-keywords="sign out">${I("logout")}<span>Log out</span></button>
    </div>
    <div class="command-empty" hidden>No results.</div>
  </div>
  <div class="command-footer"><span><span class="kbd">↑</span><span class="kbd">↓</span>to move</span><span><span class="kbd">↵</span>to open</span><span><span class="kbd">esc</span>to close</span></div>
</dialog>`,
      },
      {
        label: "Trigger",
        html: `<div class="stack s-fit">
  <button class="search-trigger">${I("search")}<span>Search files and people</span><span class="kbd">⌘K</span></button>
  <button class="search-trigger">${I("sparkles")}<span>Ask the agent</span><span class="kbd">⌘J</span></button>
</div>`,
      },
    ],
  },
  {
    slug: "inspector",
    block: true,
    name: "Inspector",
    lede: "Properties in two columns,\nvalues you can click to change.",
    layers: ["blocks.inspector"],
    leads: ["Inspector"],
    guide: {
      sizes: [["Panel", "grouped surface, header 44 with 12 left"], ["Section", "12 sides, hairline between, 12 title"], ["Property row", "32 tall, label 36%, 13 text"], ["Editable value", "hover fill 8 past the text, radius 7"]],
      do: ["Use `dl.props` for facts about one thing.", "Make a value a `button.prop-edit` when clicking it opens a menu or field.", "Write `Empty` in ink 3 for a missing value instead of a dash.", "Fold long sections with `details.panel-section`.", "Dock it with `.panel-docked` next to `.main`."],
      dont: ["No form inputs that are always open in an inspector.", "No icons on every label; only where they help scanning.", "No more than one panel per screen."],
      rules: [1, 3, 8, 12],
    },
    examples: [
      {
        label: "Panel",
        html: `<aside class="panel s-fit-side">
  <div class="panel-header"><span class="panel-title">Q3 summary.pdf</span><button class="btn btn-icon btn-sm" aria-label="More">${I("dots")}</button><button class="btn btn-icon btn-sm" aria-label="Close">${I("x")}</button></div>
  <div class="panel-section">
    <dl class="props">
      <dt>Status</dt><dd><button class="prop-edit"><span class="badge tone-orange">In review</span></button></dd>
      <dt>Owner</dt><dd><button class="prop-edit"><span class="avatar avatar-sm">AO</span><span>Amara Okafor</span></button></dd>
      <dt>Due</dt><dd><button class="prop-edit"><span>Oct 14, 2026</span></button></dd>
      <dt>Label</dt><dd><button class="prop-edit"><span class="prop-empty">Empty</span></button></dd>
    </dl>
  </div>
  <details class="panel-section" open>
    <summary class="panel-section-title">Details</summary>
    <dl class="props">
      <dt>Size</dt><dd class="num">2.4 MB</dd>
      <dt>Pages</dt><dd class="num">18</dd>
      <dt>Created</dt><dd>Sep 2, 2026</dd>
    </dl>
  </details>
</aside>`,
      },
      {
        label: "Properties",
        html: `<dl class="props s-fit-side">
  <dt>${I("clock")}Updated</dt><dd>4 min ago</dd>
  <dt>${I("user")}Assignee</dt><dd><button class="prop-edit" popovertarget="demo-assignee"><span class="avatar avatar-sm">LN</span><span>Lena Novak</span></button>
    <div class="menu" id="demo-assignee" popover role="menu">
      <button class="menu-item" role="menuitemradio" aria-checked="true"><span class="avatar avatar-sm">LN</span><span>Lena Novak</span>${TICK}</button>
      <button class="menu-item" role="menuitemradio" aria-checked="false"><span class="avatar avatar-sm">KT</span><span>Kenji Tanaka</span>${TICK}</button>
    </div>
  </dd>
  <dt>${I("star")}Priority</dt><dd><button class="prop-edit"><span>High</span></button></dd>
  <dt>${I("link")}Link</dt><dd><a href="#">atlas.app/f/8f2a</a></dd>
</dl>`,
      },
      {
        label: "Collapsed",
        html: `<div class="panel s-fit-side">
  <details class="panel-section">
    <summary class="panel-section-title">Permissions</summary>
    <dl class="props"><dt>Viewers</dt><dd class="num">12</dd><dt>Editors</dt><dd class="num">3</dd></dl>
  </details>
  <details class="panel-section">
    <summary class="panel-section-title">History</summary>
    <dl class="props"><dt>Versions</dt><dd class="num">9</dd></dl>
  </details>
</div>`,
      },
    ],
  },
  {
    slug: "feed",
    block: true,
    name: "Feed and comments",
    lede: "Who did what, and when.\nA hairline ties each event to the next.",
    layers: ["blocks.feed"],
    leads: ["Activity feed"],
    guide: {
      sizes: [["Mark", "20 avatar or icon, line 1 at the centre"], ["Event", "13 text, 16 between events"], ["Comment", "avatar 28, 14 body, 12 time"], ["Reaction", "24 tall, radius 7"], ["Inbox row", "8 dot, 14 title, 13 snippet"]],
      do: ["Bold only the actor and the object: “**Lena** moved **Q3 roadmap**”.", "Use relative time under a day, then dates.", "Quote a comment in `.feed-quote` inside the event.", "Mark unread inbox rows with `data-unread`; the dot and weight follow.", "Toggle reactions with `aria-pressed`; the count follows."],
      dont: ["No coloured icons unless the event is a status change.", "No timestamps in full ISO form.", "No avatars bigger than 28 in a feed."],
      rules: [3, 7, 8, 12],
    },
    examples: [
      {
        label: "Activity",
        html: `<div class="feed s-fit-feed">
  <div class="feed-item"><span class="avatar avatar-sm">LN</span><div class="feed-body"><strong>Lena Novak</strong> moved <strong>Q3 roadmap</strong> to In review</div><span class="feed-time">4m</span></div>
  <div class="feed-item"><span class="avatar avatar-sm">KT</span><div class="feed-body"><strong>Kenji Tanaka</strong> commented<div class="feed-quote">Can we ship the pricing copy on Friday?</div></div><span class="feed-time">1h</span></div>
  <div class="feed-item"><span class="feed-icon">${I("upload")}</span><div class="feed-body"><strong>Amara Okafor</strong> uploaded 3 files</div><span class="feed-time">Oct 9</span></div>
  <div class="feed-item"><span class="feed-icon">${I("plus")}</span><div class="feed-body"><strong>Amara Okafor</strong> created the project</div><span class="feed-time">Oct 2</span></div>
</div>`,
      },
      {
        label: "Timeline",
        html: `<div class="feed s-fit-feed">
  <div class="feed-item"><span class="feed-icon"><span class="dot tone-live"></span></span><div class="feed-body"><strong>Deploy</strong> is running</div><span class="feed-time">now</span></div>
  <div class="feed-item"><span class="feed-icon"><span class="dot tone-green"></span></span><div class="feed-body"><strong>Tests</strong> passed, 214 of 214</div><span class="feed-time">2m</span></div>
  <div class="feed-item"><span class="feed-icon"><span class="dot tone-red"></span></span><div class="feed-body"><strong>Lint</strong> failed on 2 files, then passed</div><span class="feed-time">6m</span></div>
</div>`,
      },
      {
        label: "Comment",
        html: `<div class="comment s-fit-feed">
  <span class="avatar">SR</span>
  <div class="comment-main">
    <div class="comment-head"><strong>Sofia Reyes</strong><span>2 h</span></div>
    <p class="comment-body">The new onboarding cut drop-off from 31% to 22%. I’d keep the checklist and drop the tour.</p>
    <div class="comment-actions">
      <button class="reaction" aria-pressed="true">👍 <span class="num">4</span></button>
      <button class="reaction" aria-pressed="false">🎉 <span class="num">1</span></button>
      <button class="btn btn-ghost btn-sm">Reply</button>
    </div>
  </div>
</div>`,
      },
      {
        label: "Inbox",
        html: `<div class="list s-fit-feed">
  <a class="inbox-item" href="#" data-unread><span class="inbox-title">Kenji mentioned you in Q3 roadmap</span><span class="inbox-time">4m</span><span class="inbox-snippet">“@Lena can you check the numbers on slide 6?”</span></a>
  <a class="inbox-item" href="#" data-unread><span class="inbox-title">Export finished</span><span class="inbox-time">1h</span><span class="inbox-snippet">revenue.csv is ready to download, 812 KB.</span></a>
  <a class="inbox-item" href="#"><span class="inbox-title">Amara invited you to Brand refresh</span><span class="inbox-time">Oct 9</span><span class="inbox-snippet">You can edit files and comment.</span></a>
</div>`,
      },
    ],
  },
  {
    slug: "board",
    block: true,
    name: "Board",
    lede: "Columns on grey, flat cards.\nDrag them, or move them with Alt and the arrows.",
    layers: ["blocks.board"],
    leads: ["Board"],
    guide: {
      sizes: [["Column", "248 wide, radius 10, padding 4"], ["Header", "40 tall, 13 at 500, count in 12"], ["Card", "radius 6 (10 − 4), padding 8, 4 apart"], ["Card text", "13 title, 12 meta 8 below"], ["Add", "28 tall, radius 6"]],
      do: ["Keep a card to a title and one line of facts.", "Let `plinth.js` make cards draggable and keep the counts.", "Listen for `plinth:move` to save the new order.", "Scroll the board sideways; columns snap."],
      dont: ["No colour per column; the header names the state.", "No descriptions on cards; open a sheet for details.", "No more than about six columns."],
      rules: [1, 4, 7, 10],
    },
    examples: [
      {
        label: "Board",
        wide: true,
        html: `<div class="board" style="--board-column: 200px">
  <section class="board-column" aria-label="To do">
    <header class="board-header">To do<span class="count">2</span><button class="btn btn-icon btn-sm" aria-label="Add card">${I("plus")}</button></header>
    <div class="board-list">
      <article class="board-card"><div class="board-card-title">Write pricing page copy</div><div class="board-card-meta"><span class="tag">copy</span><span>Fri</span><span class="avatar avatar-sm">LN</span></div></article>
      <article class="board-card"><div class="board-card-title">Interview two designers</div><div class="board-card-meta">${I("clock")}<span>Oct 14</span><span class="avatar avatar-sm">KT</span></div></article>
    </div>
    <button class="board-add">${I("plus")}Add card</button>
  </section>
  <section class="board-column" aria-label="In progress">
    <header class="board-header">In progress<span class="count">1</span><button class="btn btn-icon btn-sm" aria-label="Add card">${I("plus")}</button></header>
    <div class="board-list">
      <article class="board-card"><div class="board-card-title">Q3 board deck</div><div class="board-card-meta"><span class="badge tone-live">Running</span><span class="avatar avatar-sm">AO</span></div></article>
    </div>
    <button class="board-add">${I("plus")}Add card</button>
  </section>
  <section class="board-column" aria-label="Done">
    <header class="board-header">Done<span class="count">1</span><button class="btn btn-icon btn-sm" aria-label="Add card">${I("plus")}</button></header>
    <div class="board-list">
      <article class="board-card"><div class="board-card-title">Migrate storage to EU region</div><div class="board-card-meta"><span class="badge tone-green">Done</span><span class="avatar avatar-sm">SR</span></div></article>
    </div>
    <button class="board-add">${I("plus")}Add card</button>
  </section>
</div>`,
      },
      {
        label: "Card states",
        html: `<div class="board-column" style="flex: none; width: 248px">
  <div class="board-list" style="padding-top: var(--space-2)">
    <article class="board-card" draggable="false"><div class="board-card-title">Resting</div><div class="board-card-meta"><span>Flat on the column</span></div></article>
    <article class="board-card" draggable="false" data-lifted><div class="board-card-title">Lifted</div><div class="board-card-meta"><span>While it moves</span></div></article>
    <article class="board-card" draggable="false" data-dragging><div class="board-card-title">Slot</div></article>
  </div>
</div>`,
      },
    ],
  },
  {
    slug: "forms",
    block: true,
    name: "Form layout",
    lede: "Sections with the why on the left,\nfields on the right. Uploads and codes.",
    layers: ["blocks.form"],
    leads: ["Form layout"],
    guide: {
      sizes: [["Section", "28 above and below, hairline between"], ["Columns", "2 : 3 from 600 wide, 40 apart"], ["Fields", "16 apart, rows of two 12 apart"], ["Affix", "28, prefix in ink 3"], ["Dropzone", "radius 10, 24 padding, 40 icon"], ["Code", "36 × 44 boxes, 6 apart, 22 digits"]],
      do: ["Say in the hint why a section matters, in one sentence.", "Pair short fields with `.form-row`.", "End with `.form-footer`: a note left, actions right.", "Show each upload as a `.file` row with its progress.", "Let `plinth.js` move focus and handle paste in `.code-input`."],
      dont: ["No dashed borders on the dropzone; the fill and icon carry it.", "No three-column forms.", "No placeholder-only labels in sections."],
      rules: [1, 3, 6, 11, 12],
    },
    examples: [
      {
        label: "Sections",
        wide: true,
        html: `<form class="form" onsubmit="return false">
  <section class="form-section">
    <div><h3 class="form-section-title">Profile</h3><p class="form-section-hint">Shown on your comments and in the member list.</p></div>
    <div class="form-fields">
      <div class="form-row">
        <label class="field"><span class="field-label">First name</span><input class="input" value="Lena"></label>
        <label class="field"><span class="field-label">Last name</span><input class="input" value="Novak"></label>
      </div>
      <label class="field"><span class="field-label">Profile link</span><span class="input-affix"><span>atlas.app/</span><input class="input" value="lena"></span></label>
    </div>
  </section>
  <section class="form-section">
    <div><h3 class="form-section-title">Workspace</h3><p class="form-section-hint">Applies to everyone in Atlas.</p></div>
    <div class="form-fields">
      <label class="field"><span class="field-label">Default role</span><select class="input"><option>Viewer</option><option selected>Editor</option></select><span class="field-hint">New members join with this role.</span></label>
    </div>
  </section>
  <div class="form-footer"><span class="caption">Saved 4 min ago</span><button class="btn btn-text" type="button">Cancel</button><button class="btn btn-primary">Save</button></div>
</form>`,
      },
      {
        label: "Upload",
        html: `<div class="stack s-fit-feed">
  <label class="dropzone">
    <input type="file" multiple aria-label="Upload files">
    <span class="dropzone-icon">${I("upload")}</span>
    <strong>Drop files or click to upload</strong>
    <span>PDF, CSV or PNG, up to 50 MB each</span>
  </label>
  <div class="list">
    <div class="file"><span class="file-icon">${I("file")}</span><div class="file-main"><span class="file-name">q3-summary.pdf</span><progress class="progress" value="64" max="100"></progress><span class="file-meta">1.5 of 2.4 MB</span></div><button class="btn btn-icon btn-sm" aria-label="Cancel upload">${I("x")}</button></div>
    <div class="file"><span class="file-icon">${I("table")}</span><div class="file-main"><span class="file-name">revenue.csv</span><span class="file-meta">812 KB · Uploaded</span></div><button class="btn btn-icon btn-sm" aria-label="Remove file">${I("trash")}</button></div>
  </div>
</div>`,
      },
      {
        label: "Code",
        html: `<div class="field">
  <span class="field-label" id="code-label">Verification code</span>
  <div class="code-input" role="group" aria-labelledby="code-label">
    <input inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="Digit 1">
    <input inputmode="numeric" maxlength="6" aria-label="Digit 2">
    <input inputmode="numeric" maxlength="6" aria-label="Digit 3">
    <span class="code-input-gap" aria-hidden="true"></span>
    <input inputmode="numeric" maxlength="6" aria-label="Digit 4">
    <input inputmode="numeric" maxlength="6" aria-label="Digit 5">
    <input inputmode="numeric" maxlength="6" aria-label="Digit 6">
  </div>
  <span class="field-hint">Sent to lena@atlas.app. Paste works too.</span>
</div>`,
      },
      {
        label: "Affix",
        html: `<div class="stack s-fit">
  <span class="input-affix"><span>https://</span><input class="input" value="atlas.app" aria-label="Domain"></span>
  <span class="input-affix"><input class="input" value="250" aria-label="Limit"><span>GB</span></span>
</div>`,
      },
    ],
  },
  {
    slug: "steps",
    block: true,
    name: "Steps and checklists",
    lede: "Where you are, what is done,\nwhat comes next.",
    layers: ["blocks.steps"],
    leads: ["Steps"],
    guide: {
      sizes: [["Marker", "20 circle, 12 number at 450"], ["Connector", "hairline, ink 3 once passed"], ["Vertical", "20 between steps, 12 hint"], ["Checklist row", "40 tall, 16 ring, chevron 14"], ["Open row", "28 indent, 12 below"]],
      do: ["Mark the current step with `aria-current=\"step\"`; earlier steps turn done on their own.", "Keep step names to one or two words.", "Use a checklist for onboarding: each row opens to one sentence and one action.", "Mark finished rows with `data-done` and say the count in the header."],
      dont: ["No green ticks; done is ink, like the rest.", "No more than five steps in a row.", "No numbers in the label; the marker counts."],
      rules: [3, 7, 10, 12],
    },
    examples: [
      {
        label: "Stepper",
        wide: true,
        html: `<ol class="stepper" aria-label="Setup">
  <li class="stepper-item">Account</li>
  <li class="stepper-item">Workspace</li>
  <li class="stepper-item" aria-current="step">Invite</li>
  <li class="stepper-item">Billing</li>
</ol>`,
      },
      {
        label: "Vertical",
        fit: true,
        html: `<ol class="stepper stepper-vertical s-fit-feed" aria-label="Import">
  <li class="stepper-item"><span class="stepper-text">Connect source<small>Google Drive, 214 files found</small></span></li>
  <li class="stepper-item" aria-current="step"><span class="stepper-text">Map fields<small>Match columns to properties</small></span></li>
  <li class="stepper-item"><span class="stepper-text">Import<small>About 2 minutes</small></span></li>
</ol>`,
      },
      {
        label: "Checklist",
        html: `<div class="card s-fit-feed">
  <div class="card-header"><span class="card-title">Get started</span><span class="caption num">2 of 4</span></div>
  <div class="card-body">
    <progress class="progress" value="50" max="100" aria-label="Setup progress"></progress>
    <div class="checklist" style="margin-top: var(--space-4)">
      <details class="checklist-item" data-done><summary>Create a workspace</summary><div>Done on Oct 2.</div></details>
      <details class="checklist-item" data-done><summary>Upload your first file</summary><div>q3-summary.pdf, 2.4 MB.</div></details>
      <details class="checklist-item" open><summary>Invite your team</summary><div>Members see every project you share.<button class="btn btn-sm btn-primary">Invite members</button></div></details>
      <details class="checklist-item"><summary>Connect a source</summary><div>Sync files from Google Drive or Dropbox.<button class="btn btn-sm">Connect</button></div></details>
    </div>
  </div>
</div>`,
      },
    ],
  },
  {
    slug: "calendar",
    block: true,
    name: "Calendar",
    lede: "A month of 32px days.\nToday has a dot, a range has a band.",
    layers: ["blocks.calendar"],
    leads: ["Calendar"],
    guide: {
      sizes: [["Day", "32 square, radius 7, 13 tabular"], ["Weekday", "24 tall, 12 at 450"], ["Header", "28, 14 month at 500"], ["Today", "500 weight, 4 dot below"], ["Range", "fill 1 band, ends in ink"]],
      do: ["Start weeks on Monday unless the locale says Sunday.", "Mark today with `aria-current=\"date\"` and the pick with `aria-selected`.", "Give each day an `aria-label` with the full date.", "Put it in a `.popover` under a date field; the popover pads it."],
      dont: ["No colour for weekends.", "No week numbers unless people plan by week.", "No disabled days without a reason in the hint."],
      rules: [4, 7, 11],
    },
    examples: [
      {
        label: "Month",
        html: `<div class="calendar" data-select>
  ${calendarHeader()}
  ${calendarDays({ selected: [18], disabled: [25, 26] })}
</div>`,
      },
      {
        label: "Range",
        html: `<div class="calendar">
  ${calendarHeader()}
  ${calendarDays({ range: [9, 17] })}
</div>`,
      },
      {
        label: "Date field",
        html: `<label class="field s-fit">
  <span class="field-label">Due date</span>
  <button class="input" type="button" popovertarget="demo-date">${I("calendar")}Dec 18, 2026</button>
</label>
<div class="popover" id="demo-date" popover>
  <div class="calendar" data-select>
    ${calendarHeader()}
    ${calendarDays({ selected: [18] })}
  </div>
</div>`,
      },
    ],
  },
)
