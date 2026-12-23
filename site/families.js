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
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="check" type="checkbox" checked> Notify me</label>
  <label class="choice"><input class="check" type="checkbox"> Weekly digest</label>
  <label class="choice"><input class="check" type="checkbox" data-indeterminate> Some projects</label>
</div>`,
      },
      {
        label: "Radio",
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="radio" type="radio" name="state" checked> Draft</label>
  <label class="choice"><input class="radio" type="radio" name="state"> Published</label>
  <label class="choice"><input class="radio" type="radio" name="state"> Archived</label>
</div>`,
      },
      {
        label: "Switch",
        html: `<div class="stack stack-tight">
  <label class="choice"><input class="switch" type="checkbox" role="switch" checked> Auto-save</label>
  <label class="choice"><input class="switch" type="checkbox" role="switch"> Public link</label>
</div>`,
      },
      {
        label: "Disabled",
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
        wide: true,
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
    lede: "Native dialog and popover.\nA 3px frame and a soft shadow.",
    layers: ["components.overlay"],
    leads: ["Dialog", "Menu"],
    guide: {
      sizes: [["Frame", "3px band, a hairline each side; outer radius + 3"], ["Dialog", "radius 16, padding 20, max 440, large 640"], ["Sheet", "400 wide, radius 16, padding 20"], ["Popover", "radius 12, padding 12, max 320"], ["Menu", "radius 10, padding 4, min 170"], ["Menu item", "radius 6, 4 × 8 padding, 14 at 400"]],
      do: ["Use native `<dialog>` and `popover`.", "Title, one line of text, then actions on the right.", "Close on Esc and on a click outside (`closedby=\"any\"`).", "Anchor menus to their trigger; `plinth.js` flips them when short of room."],
      dont: ["No other border on overlays; the kit's frame is the only one.", "No dialog for something a menu or popover can do.", "No more than one primary action in a dialog."],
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
      sizes: [["Composer", "radius 12, 12 × 14 padding, 14 text, `--shadow-composer`"], ["Send", "24 icon button, 12 from the corner"], ["User message", "radius 12, 8 × 12 padding, `--fill-1`, max 85%"], ["Step", "13, 22 indent, 12 status icon"], ["Thread", "12 between messages"]],
      do: ["Right-align the user, leave the agent full width.", "Show each tool call as a step: done, running or failed.", "Put copy and retry in `.msg-actions` under the reply.", "Keep one composer per screen, at the bottom."],
      dont: ["No chat bubbles for the agent.", "No borders around the composer; it uses `--shadow-composer`.", "No coloured send button; it is ink."],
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
      sizes: [["Type", "28 title, 22 heading, 14 label, 14 body, 13 meta, 12 caption"], ["Weights", "400, 450, 500"], ["Radius", "4, 5, 7, 10, 12, 16"], ["Space", "2, 4, 6, 8, 12, 16, 20, 24, 28, 40, 64, 96"], ["Motion", "120 exit, 200 fade, 320 spring, 460 sheet"]],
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
  <div class="row"><span class="cluster"><span class="avatar avatar-sm" style="background: var(--bg)"></span><span>--bg</span></span><span class="caption">page</span></div>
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
