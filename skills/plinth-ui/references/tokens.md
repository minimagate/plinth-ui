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

