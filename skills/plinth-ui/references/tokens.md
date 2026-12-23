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

