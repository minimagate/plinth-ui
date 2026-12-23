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

