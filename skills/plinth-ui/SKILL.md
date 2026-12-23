---
name: plinth-ui
description: Build or restyle any web page, app screen, dashboard, form or agent chat UI with Plinth UI, an HTML and CSS kit with neutral greys, the system font and no borders (plinth.css, optional plinth.js, Lucide icons). Use when the user mentions Plinth, asks for a minimal, neutral or Apple-like interface in plain HTML/CSS, or a project already links plinth.css.
---

# Plinth UI

Plinth is one stylesheet of tokens, layout primitives, plain HTML components and blocks (sidebar, command palette, toolbar, inspector, board, form layout, feed, steps, calendar), set in the system font, with light and dark built in. Build screens from its classes; write almost no CSS of your own.

## Setup

1. Copy `assets/plinth.css`, `assets/plinth.js` and the icons you need from `assets/icons/` into the project (skip any already there).
2. In the page:

```html
<html lang="en">                             <!-- data-theme="light" or "dark" to force one; omit to follow the system -->
<link rel="stylesheet" href="plinth.css">
<script src="plinth.js" defer></script>    <!-- optional: indicators, menus, toasts, command palette, selection, sorting, drag and drop -->
```

Plinth sits in `@layer plinth.*`, so your unlayered CSS wins. Use its tokens (`var(--space-5)`, `var(--ink-2)`) in anything you add, never raw values.

## Non-negotiable rules

- **No border strokes.** Separate with surface (`--bg`, `--bg-2`, `--fill-*`), and space; `--shadow-overlay` only on floating layers, never inside a component. Hairlines (`--line`) only between rows, in tables, accordions, section headers and menus. Focus rings stay.
- **Nested radius = outer − inset.** Menu 10 with 4px padding → 6px items; segmented 10 with 2px padding → 8px segments; field 7 with a 4px key inset → 3px key.
- **Not pill-shaped.** Controls are 7px. Only switch, badge, toast, progress and slider track are pills.
- **Small type.** 12–14px for everything except one title (28) and dialog headings (22). Weights 400, 450, 500 only.
- **Neutral; colour means status.** Green, orange, red only for done, waiting, failed or danger, always with a word (`.badge.tone-green`). One ink primary button per view.
- **System font only.** No monospace, no web fonts.
- **Motion from tokens only** (`--dur-*`, `--ease`, `--ease-in-out`, `--ease-exit`; `--ease-spring` only on choice controls); buttons that open overlays never scale on press.
- **Both themes** must read; never a colour that only works on white.

## Workflow

1. Pick a page recipe from `references/layout.md` (app shell + list, settings, centred form, dashboard).
2. Reach for a block from `references/blocks.md` (sidebar, toolbar, command palette, inspector, board, form layout, feed, steps, calendar) before writing layout CSS, then fill it with components from `references/components.md`. Read only the families you need.
3. Icons: inline Lucide SVG with `class="lucide"` and `aria-hidden="true"`; see `references/icons-and-js.md`.
4. Need a token value or the motion scale? `references/tokens.md`. Full rules: `references/rules.md`.

## Before you say done

- Search your CSS and markup for `border:` other than `0`, raw hex colours, raw px font sizes and new radii. Remove them.
- Check every nested radius against outer − inset.
- Open the page in a real browser in light, dark and a 390px-wide viewport; look at the screenshots. Fix overflow, clipped text and anything floating unanchored.
- Every icon-only button has an `aria-label`; forms use `<label class="field">`; overlays use `<dialog>` or `popover`.
- Empty, loading, error and disabled states exist where the data can be missing.
