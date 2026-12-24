#!/usr/bin/env bash
# Generate one illustrated plate (a still image the film animates), then upscale it for a 1920 or 1080 frame.
#   bash scripts/plate.sh <out.jpg> "<prompt>" [--ref same-composition.png] [--width 2560]
# Provider: the Antigravity CLI (`agy`, Nano Banana image model) when installed and signed in; else
# `npx hyperframes media-use resolve --type image` (HeyGen or a local model, references/scenes.md).
# --ref restyles an existing plate and keeps its composition: the way to get one world in several looks.
# Writes <out.jpg> (upscaled, lanczos + light unsharp) and keeps the raw file next to it as <out>.src.png.
set -euo pipefail
out="${1:?usage: plate.sh <out.jpg> \"<prompt>\" [--ref image] [--width 2560]}"; prompt="${2:?prompt missing}"; shift 2
ref=""; width=2560
while [ $# -gt 0 ]; do
  case "$1" in
    --ref) ref="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; shift 2 ;;
    --width) width="$2"; shift 2 ;;
    *) echo "plate.sh: unknown option $1" >&2; exit 2 ;;
  esac
done
mkdir -p "$(dirname "$out")"
dir="$(cd "$(dirname "$out")" && pwd)"; base="$(basename "${out%.*}")"; raw="$dir/$base.src.png"
rm -f "$raw"

if command -v agy >/dev/null 2>&1; then
  edit=""; [ -n "$ref" ] && edit=" Edit the input image $ref: keep its exact composition, camera and layout."
  # sandboxed (terminal restricted), run from the output folder, no skill expansion; never --dangerously-skip-permissions
  (cd "$dir" && agy -p "Use your image generation tool (best quality, largest resolution available).$edit Prompt: $prompt. Save the result exactly as $raw (PNG). Reply only with the saved path." \
    --sandbox --mode auto --disable-slash-commands --print-timeout 420s 2>&1 | tail -2 >&2) || echo "plate.sh: agy failed, trying media-use" >&2
fi
if [ ! -s "$raw" ]; then
  [ -n "$ref" ] && echo "plate.sh: --ref needs agy; generating without it" >&2
  res="$(cd "$dir" && npx --yes hyperframes media-use resolve --type image --intent "$prompt" --project . 2>&1 | tail -1)"
  src="$(printf '%s' "$res" | sed -n 's/.*→ \([^ ]*\).*/\1/p')"
  [ -n "$src" ] && [ -s "$dir/$src" ] && cp "$dir/$src" "$raw"
fi
[ -s "$raw" ] || { echo "plate.sh: no image generated (agy missing or signed out, and media-use failed: $res)" >&2; exit 1; }

ffmpeg -v error -y -i "$raw" -vf "scale=${width}:-2:flags=lanczos,unsharp=5:5:0.5" -q:v 3 "$out"
size="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$raw")"
echo "$out (from $size)"
[ "${size%x*}" -lt 1280 ] && echo "plate.sh: warning: source only ${size} (a stock or cut-out image?): look at it, regenerate or pick another provider" >&2
exit 0
