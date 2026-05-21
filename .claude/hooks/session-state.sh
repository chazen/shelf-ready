#!/bin/bash
# Injects a compact workspace state brief into every prompt.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

SOURCING="$ROOT/context/sourcing.md"
PRODUCT="$ROOT/context/product.md"

[[ ! -f "$SOURCING" || ! -f "$PRODUCT" ]] && exit 0

PHASE=$(grep -m1 'Current phase' "$SOURCING" | sed 's/.*: *//' | tr -d '\r')
# grab open actions, strip markdown checkbox, join with separator
OPEN_ACTIONS=$(grep '^\- \[ \]' "$SOURCING" | sed 's/^\- \[ \] *//' | head -3 | awk '{printf "%s%s", (NR>1 ? " / " : ""), $0} END{print ""}')
RETAIL=$(grep 'Target retail price' "$PRODUCT" | head -1 | sed 's/.*: *//' | tr -d '\r')
# extract margin percentage before the em-dash note
MARGIN=$(grep 'Current actual margin' "$PRODUCT" | head -1 | grep -oE '[0-9]+%' | head -1)

echo "=== Workspace state ($(date +%Y-%m-%d)) ==="
[[ -n "$PHASE" ]]   && echo "Phase:  $PHASE"
[[ -n "$RETAIL" ]]  && echo "Price:  $RETAIL  |  Current margin: ${MARGIN:-see landed-cost-model.csv}"
[[ -n "$OPEN_ACTIONS" ]] && echo "Open:   $OPEN_ACTIONS"
echo "==================================="
