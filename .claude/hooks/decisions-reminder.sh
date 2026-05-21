#!/bin/bash
# After writing to a decision-triggering file, remind to log to decisions.md.
# Called with the path of the file just written.

FILE="${1:-}"

TRIGGER_FILES=(
  "landed-cost-model.csv"
  "supply-chain.md"
  "test-log.md"
  "print-log.md"
)

BASENAME=$(basename "$FILE")

for TRIGGER in "${TRIGGER_FILES[@]}"; do
  if [[ "$BASENAME" == "$TRIGGER" ]]; then
    echo ""
    echo ">> If you just made a decision, append it to context/decisions.md:"
    echo "   YYYY-MM-DD | [decision] | [rationale]"
    break
  fi
done

# Also trigger for any new file written to 03-sourcing/suppliers/
if [[ "$FILE" == *"03-sourcing/suppliers/"* && "$BASENAME" != "supplier-template.md" ]]; then
  echo ""
  echo ">> Supplier file updated. If status changed, update context/sourcing.md and append to context/decisions.md."
fi
