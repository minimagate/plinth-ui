---
name: plinth-review
description: Audit a page, component or diff built with Plinth UI against its rules (no border strokes, nested radii, type scale, tokens only, status-only colour, motion tokens, themes, accessibility) and report each violation with its fix. Use when asked to review, check, lint or QA a Plinth page, or before shipping Plinth UI work.
---

# Plinth review

Read-only by default: report, do not edit, unless asked to fix.

## Steps

1. Collect the files: HTML, any CSS outside `plinth.css`, and inline styles.
2. Run the static checks below (grep is enough).
3. Open the page in a real browser in light, dark and a 390px viewport; screenshot each and look at them.
4. Report.

## Static checks

| Rule | Look for | Fix |
|---|---|---|
| No border strokes | `border:` / `border-*:` not `0` or `none`; `outline` used as decoration; `box-shadow: 0 0 0 1px` rings, outside the kit's overlay frame (`--frame`, `--shadow-framed`) | surface contrast (`--bg-2`, `--fill-1`), space, or a Plinth shadow; hairline `--line` only between rows |
| Nested radius | inner `border-radius` not equal to outer radius − inset | `calc(var(--radius-card) - <inset>)` |
| Not pill-shaped | `999px` / `--radius-pill` on anything but switch, badge, toast, progress, slider | `--radius-ctl` (7px) |
| Tokens only | raw hex/rgb, px font sizes, px radii, raw durations or easings | the matching `--*` token |
| Type scale | sizes outside 12/13/14/22/28; weights above 500; more than one `.title` | nearest scale step; `--weight-strong` |
| Fonts | monospace, `font-family` other than `var(--font)` | remove |
| Colour | green/orange/red not tied to status, or status without a word | neutral greys; `.badge.tone-*` with a label |
| Primary | more than one `.btn-primary` in a view | demote to `.btn` |
| Motion | `transition: all`, layout properties animated, no reduced-motion path | opacity/translate/scale with `--dur-*` and `--ease*` |
| Accessibility | icon-only buttons without `aria-label`, inputs without labels, div-based dialogs or menus | `aria-label`, `<label class="field">`, `<dialog>`, `popover` |

## Visual checks

Clipped or overlapping text, controls floating unanchored, contrast lost in dark, horizontal scroll at 390px, cards nested in cards, empty or loading states missing.

## Report format

One line per violation, most severe first:

```
[rule] file:line or selector: what is wrong → exact fix
```

End with a one-line verdict (ship / fix first) and the screenshot paths.
