#!/bin/sh
set -e
cd "$(dirname "$0")"
kit=..
ui=plinth-ui
rm -rf "$ui/assets" "$ui/references"
mkdir -p "$ui/assets" "$ui/references"
cp "$kit/plinth.css" "$kit/plinth.js" "$ui/assets/"
cp -R "$kit/icons" "$ui/assets/icons"
split() {
  awk -v start="$1" -v stop="$2" '
    index($0, start) == 1 { on = 1 }
    on && stop != "" && index($0, stop) == 1 { on = 0 }
    on { print }
  ' "$kit/AGENTS.md"
}
split "## Rules" "## Tokens" > "$ui/references/rules.md"
{ split "## Tokens" "## Spacing and layout"; split "## Motion" "## Icons"; } > "$ui/references/tokens.md"
split "## Spacing and layout" "## Motion" > "$ui/references/layout.md"
{ split "## Icons" "## Components"; } > "$ui/references/icons-and-js.md"
split "## Components" "## Blocks" > "$ui/references/components.md"
split "## Blocks" "" > "$ui/references/blocks.md"
rm -f plinth-skills.zip
zip -qr plinth-skills.zip plinth-ui plinth-orchestrate plinth-review -x '*.DS_Store'
echo "built plinth-skills.zip"
