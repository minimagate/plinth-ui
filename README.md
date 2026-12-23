# Plinth UI

![Plinth UI](site/cover/cover.png)

Site: https://minimagate.github.io/plinth-ui/

An HTML and CSS kit for agents that build interfaces. `plinth.css` (116 KB, 17 KB gzipped) holds tokens, base styles, layout primitives, 22 component families and 10 blocks (sidebar, card blocks, toolbar and selection, command palette, inspector, feed, board, form layout, steps, calendar) in 35 cascade layers. It uses the system font, `light-dark()` colours that follow the system theme or `data-theme`, 28px controls and nested radii equal to the outer radius minus the inset. Surfaces are separated by fill and shadow, with no borders; green, orange and red mark status only. Motion uses 4 duration and 3 easing tokens and drops to 1ms under `prefers-reduced-motion`. No build step, no framework.

Site: https://minimagate.github.io/plinth-ui/

## Install

Copy `plinth.css`, and `plinth.js` if you need it, into your project:

```html
<link rel="stylesheet" href="plinth.css">
<script src="plinth.js" defer></script>
```

Or link the hosted files:

```html
<link rel="stylesheet" href="https://minimagate.github.io/plinth-ui/plinth.css">
<script src="https://minimagate.github.io/plinth-ui/plinth.js" defer></script>
```

## Files

- `plinth.css`: tokens, base, layout and components, one `@layer` per family.
- `plinth.js`: optional, 28 KB (8 KB gzipped), no dependencies. Cursor-following labels (`data-cursor`), sliding indicators for segmented controls and tabs, anchored menus and popovers, context menus, slider fill, `Plinth.toast()`, and the blocks' behaviour: the ⌘K command palette, sidebar collapse, row selection with the action bar, table sorting, board drag and drop, one-time code input.
- `icons/`: the 68 Lucide icons the kit uses (ISC, see `icons/LICENSE`). Paste them inline so they take `currentColor`.
- `AGENTS.md`: 12 rules, every token, spacing and layout recipes, and a snippet for every component and block. Give it to an agent.
- `index.html`, `components.html`, `skills.html` + `site.css`: the documentation site. Serve the folder with any static server, e.g. `python3 -m http.server`.
- `tools/pages.mjs`: rebuilds the icon sprite and the `components/` family pages from `site/families.js` (`node tools/pages.mjs 15`, the number is the cache-bust). `tools/blocks-showcase.mjs` renders the blocks section of `components.html` from the same examples.

## Skills

Download `plinth-skills.zip` from the latest GitHub release, or take it from `skills/`. It holds three skills in the Agent Skills format (a folder with a `SKILL.md`):

- `plinth-ui`: build any page with Plinth. Ships `plinth.css`, `plinth.js` and the icons in `assets/`, with the rules, tokens, layouts, component and block snippets in `references/`.
- `plinth-orchestrate`: lead a multi-agent Plinth build: file ownership, brief template, review checklist, browser checks.
- `plinth-review`: audit a page against Plinth's rules and list each violation with its fix.

Unzip into your harness's skills folder, for example `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (agents that read the shared folder), or a project's `.claude/skills/`. Any harness that loads `SKILL.md` folders works the same way. After changing `plinth.css`, `plinth.js`, `icons/` or `AGENTS.md`, run `skills/build.sh` to refresh the skill files and the zip.

## License

MIT. The Lucide icons in `icons/` are ISC, see `icons/LICENSE`.
