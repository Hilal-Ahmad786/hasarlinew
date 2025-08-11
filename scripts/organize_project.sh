#!/usr/bin/env bash
# scripts/organize_project.sh
# Dry-run by default. Use --apply to perform moves.

set -euo pipefail

APPLY=0
if [[ "${1:-}" == "--apply" ]]; then
  APPLY=1
fi

# DESTINATION | SEARCH_PATTERN (case-insensitive)
TARGETS=(
  "components/Layout.tsx|Layout.tsx"
  "components/Header.tsx|Header.tsx"
  "components/Footer.tsx|Footer.tsx"
  "components/FloatingActions.tsx|FloatingActions.tsx"

  # Homepage sections
  "components/home/Hero.tsx|Hero.tsx"
  "components/home/TrustBar.tsx|TrustBar.tsx"
  "components/home/ServicesGrid.tsx|ServicesGrid.tsx"
  "components/home/VehicleIssuesGrid.tsx|VehicleIssuesGrid.tsx"
  "components/home/ProcessTimeline.tsx|ProcessTimeline.tsx"
  "components/home/StatsStrip.tsx|StatsStrip.tsx"
  "components/home/Testimonials.tsx|Testimonials.tsx"
  "components/home/CoverageCities.tsx|CoverageCities.tsx"
  "components/home/FAQ.tsx|FAQ.tsx"
  "components/home/CTA.tsx|CTA.tsx"

  # Page entry
  "pages/index.tsx|index.tsx"
)

echo "=== Organize Project (dry-run=$([ $APPLY -eq 1 ] && echo no || echo yes)) ==="
echo

have_git=1
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || have_git=0

move_file () {
  local src="$1"
  local dest="$2"
  local destdir
  destdir="$(dirname "$dest")"
  mkdir -p "$destdir"
  if [[ $APPLY -eq 1 ]]; then
    if [[ $have_git -eq 1 ]] && git ls-files --error-unmatch "$src" >/dev/null 2>&1; then
      git mv -v "$src" "$dest"
    else
      mv -v "$src" "$dest"
    fi
  else
    echo "[DRY] mv \"$src\" \"$dest\""
  fi
}

for row in "${TARGETS[@]}"; do
  IFS="|" read -r DEST PAT <<< "$row"

  # Already in place?
  if [[ -f "$DEST" ]]; then
    echo "✔ Exists: $DEST"
    continue
  fi

  # Find candidates by filename anywhere in repo (ignore node_modules/.next)
  found=()
  while IFS= read -r f; do
    found+=("$f")
  done < <(find . \
    -path "./node_modules" -prune -o \
    -path "./.next" -prune -o \
    -type f -iname "$PAT" -print)

  # Filter out the desired dest if it somehow appeared in results
  filtered=()
  for f in "${found[@]:-}"; do
    [[ "$f" == "./$DEST" ]] && continue
    filtered+=("${f#./}")
  done

  if [[ ${#filtered[@]} -eq 0 ]]; then
    echo "✖ Missing: $DEST  (no file named $PAT found)"
    continue
  fi

  if [[ ${#filtered[@]} -gt 1 ]]; then
    echo "‼ Multiple matches for $DEST (pattern $PAT):"
    printf '   - %s\n' "${filtered[@]}"
    echo "   -> Skipping (resolve duplicates manually)."
    continue
  fi

  SRC="${filtered[0]}"
  echo "→ Move: $SRC  ->  $DEST"
  move_file "$SRC" "$DEST"
done

echo
if [[ $APPLY -eq 1 ]]; then
  echo "Done. TIP: run 'npm run dev' and fix any remaining import paths if needed."
else
  echo "Dry-run complete. Re-run with:  bash scripts/organize_project.sh --apply"
fi
