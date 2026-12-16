# Caption Studio

Animated word-by-word captions for short videos, in the browser. Seven styles: Karaoke Box, Wave, Halo, Script Duo, Highlighter, Spotlight, Wide Glow.

## Use
1. Open `index.html` in Chrome.
2. Load a video and a transcript with word timestamps.
3. Pick a style, adjust position/size, click **Export video**. The export records in real time, so keep the tab visible.

Make a transcript with Whisper (works with Nepali/Hindi via `--language ne` / `--language hi`):
```
pip install --user openai-whisper
whisper video.mp4 --model small --word_timestamps True --output_format json
```
A plain list also works: `[{"text":"Hello","start":0.1,"end":0.4}]`.

Fonts are free Google Fonts (loaded online).

## Test
```
node test.js
```
