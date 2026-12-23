---
name: plinth-orchestrate
description: Lead a multi-agent UI build on Plinth UI - split pages and components across subagents, write their briefs, assign file ownership, review their output against Plinth rules and verify in a browser. Use when a Plinth site, app or component library is too big for one agent, or the user asks to parallelise or orchestrate UI work with Plinth.
---

# Orchestrating a Plinth build

You are the lead. You plan, brief, review and verify; subagents build. Every subagent loads the `plinth-ui` skill.

## 1. Split by ownership, never by layer

- One owner per file. Two agents never edit the same file in parallel.
- `plinth.css`, `plinth.js` and `icons/` have a single owner (the "kit" agent). Page agents only consume classes; if they need a new component, they ask the lead, and the kit agent adds it.
- Typical split: kit agent (CSS, JS, icons, AGENTS.md), one agent per page or per component family page, one reviewer at the end.
- Shared contract: the kit agent keeps a class list (family → classes) current; page agents read it before building.

## 2. Brief template

Send each subagent this, filled in:

```
Goal: <one sentence of what the user wants and why>
You own: <exact files>. Do not edit: <files owned by others>.
Load the plinth-ui skill. Read AGENTS.md sections: <which>.
Build: <page or components, content in English with international names>.
Rules: no border strokes; nested radius = outer − inset; controls 7px, pills only for switch/badge/toast/progress/slider; small type (12–14, title 28); tokens only; system font only; no code comments.
Verify: screenshot light, dark and 390px in a real browser; read the images; fix before reporting.
Report: what changed, screenshot paths, open questions. Under 10 lines.
```

## 3. Review checklist (run on every handback)

- [ ] No `border:` other than `0`; no 1px box-shadow rings used as outlines; hairlines only between rows.
- [ ] Every nested radius equals outer − inset; no large radius repeated at every level.
- [ ] Only Plinth classes and tokens; no raw hex, px font sizes or new radii.
- [ ] Type scale respected; one title per page; one primary button per view.
- [ ] Colour only for status, always with a word.
- [ ] Motion uses `--dur-*` and `--ease*`; reduced motion honoured.
- [ ] Light, dark and 390px screenshots exist and look right: nothing clipped, overlapping or floating unanchored.
- [ ] Accessible: real elements, labels, `aria-label` on icon-only buttons.

Use the `plinth-review` skill for a full audit. Send failures back to the owner with the exact selector and fix; do not patch another agent's files yourself.

## 4. Finish

Run the review once more on the integrated result, take final screenshots, and report what shipped, what is still open, and where the screenshots are.
