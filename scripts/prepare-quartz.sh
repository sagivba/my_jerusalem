#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUNTIME="$ROOT/.quartz-runtime"
PIN_FILE="$ROOT/QUARTZ_VERSION"
[[ -f "$PIN_FILE" ]] || { echo "Missing QUARTZ_VERSION file" >&2; exit 1; }
PINNED_QUARTZ_VERSION="$(tr -d '\r\n' < "$PIN_FILE")"
QUARTZ_VERSION="${QUARTZ_VERSION:-$PINNED_QUARTZ_VERSION}"
VERSION_FILE="$RUNTIME/.template-quartz-version"

needs_clone=0
if [[ ! -d "$RUNTIME/.git" ]]; then
  needs_clone=1
elif [[ ! -f "$VERSION_FILE" ]] || [[ "$(cat "$VERSION_FILE")" != "$QUARTZ_VERSION" ]]; then
  needs_clone=1
fi

if [[ "$needs_clone" == "1" ]]; then
  rm -rf "$RUNTIME"
  git clone --depth 1 --branch "$QUARTZ_VERSION" https://github.com/jackyzha0/quartz.git "$RUNTIME"
  printf '%s\n' "$QUARTZ_VERSION" > "$VERSION_FILE"
fi

cp -R "$ROOT/quartz-overrides/." "$RUNTIME/"
cp "$ROOT/site.config.json" "$RUNTIME/site.config.json"
cp "$ROOT/content-planning/audits/GEOGRAPHIC-RESEARCH/MY_JERUSALEM_GEOGRAPHIC_VERIFIED_PLACES.json" "$RUNTIME/city-map-data.json"

# Apply the Hebrew UI fixes to the pinned upstream sources, including on repeat builds.
HEBREW_UI_PATCH="$ROOT/quartz-overrides/patches/hebrew-ui.patch"
if ! git -C "$RUNTIME" apply --reverse --check "$HEBREW_UI_PATCH" 2>/dev/null; then
  git -C "$RUNTIME" apply "$HEBREW_UI_PATCH"
fi

rm -rf "$RUNTIME/content"
mkdir -p "$RUNTIME/content"
while IFS= read -r rel || [[ -n "$rel" ]]; do
  [[ -z "$rel" ]] && continue
  [[ -e "$ROOT/$rel" ]] || { echo "Missing content path: $rel" >&2; exit 1; }
  cp -a "$ROOT/$rel" "$RUNTIME/content/$rel"
done < "$ROOT/scripts/content-paths.txt"
mv "$RUNTIME/content/00-Index/Home.md" "$RUNTIME/content/index.md"

if [[ ! -d "$RUNTIME/node_modules" ]]; then
  (cd "$RUNTIME" && npm ci)
fi

echo "Quartz runtime ready: $RUNTIME ($QUARTZ_VERSION)"
