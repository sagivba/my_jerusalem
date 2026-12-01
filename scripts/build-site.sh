#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
bash "$ROOT/scripts/prepare-quartz.sh"
cd "$ROOT/.quartz-runtime"
args=("$@")
has_concurrency=false
for arg in "${args[@]}"; do
  if [[ "$arg" == "--concurrency" || "$arg" == --concurrency=* ]]; then
    has_concurrency=true
    break
  fi
done
if [[ "$has_concurrency" == false ]]; then
  args+=(--concurrency 1)
fi
npx quartz build "${args[@]}"
