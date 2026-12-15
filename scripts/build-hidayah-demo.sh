#!/usr/bin/env bash
# Rebuild the Hidayah guest demo into public/apps/hidayah.
# Usage: scripts/build-hidayah-demo.sh /path/to/hidayah
# Needs the Hidayah checkout with its demo mode (EXPO_PUBLIC_DEMO_MODE) and `npm ci` done.
set -euo pipefail
HIDAYAH_DIR="${1:?Pass the path to your Hidayah checkout}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/apps/hidayah"
TMP="$(mktemp -d)"
(cd "$HIDAYAH_DIR" && EXPO_PUBLIC_DEMO_MODE=1 EXPO_BASE_URL=/apps/hidayah npx expo export --platform web --output-dir "$TMP")
rm -rf "$OUT" && mkdir -p "$(dirname "$OUT")" && mv "$TMP" "$OUT"
rm -f "$OUT/metadata.json"
echo "Hidayah demo built into $OUT"
