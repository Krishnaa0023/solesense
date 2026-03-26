#!/bin/bash
# Extract frames from video for scroll animation
# Usage: ./extract-frames.sh input-video.mp4 [fps] [output-dir]
#
# Prerequisites: brew install ffmpeg
#
# Example: ./extract-frames.sh solesense-reveal.mp4 30 ../public/frames

INPUT_VIDEO="${1:?Usage: ./extract-frames.sh <video.mp4> [fps] [output-dir]}"
FPS="${2:-30}"
OUTPUT_DIR="${3:-../public/frames}"

mkdir -p "$OUTPUT_DIR"

echo "Extracting frames at ${FPS}fps from ${INPUT_VIDEO}..."

ffmpeg -i "$INPUT_VIDEO" \
  -vf "fps=${FPS},scale=1920:-1" \
  -q:v 2 \
  "${OUTPUT_DIR}/frame-%04d.webp"

FRAME_COUNT=$(ls -1 "$OUTPUT_DIR"/frame-*.webp 2>/dev/null | wc -l | tr -d ' ')
echo "Done! Extracted ${FRAME_COUNT} frames to ${OUTPUT_DIR}/"
echo ""
echo "Next: Update TOTAL_FRAMES in ScrollReveal.tsx to ${FRAME_COUNT}"
