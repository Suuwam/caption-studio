# Caption Studio

Animated word-by-word captions for short videos, right in the browser. Supports English and Devanagari (Nepali, Hindi, Marathi).

![Styles](preview.png)

**Styles:** Karaoke Box, Wave, Halo, Script Duo, Highlighter, Spotlight, Wide Glow.

## Use
1. Open `index.html` in Chrome.
2. Load a video and a transcript with word timestamps.
3. Pick a style. Adjust the accent colour, position, size and max characters per line. Settings are saved in the browser.
4. Fix any wrong words in the **Transcript** box (`start end word`, one per line), then click **Apply edits**. Start a word with `*` to make it the Spotlight keyword. **Download JSON** saves your corrected transcript.
5. Click **Export video**. It records in real time, so keep the tab visible until the video ends.

## Transcripts
Use Whisper to make one:
```
pip install --user openai-whisper
whisper video.mp4 --model small --word_timestamps True --output_format json   # add --language ne or --language hi
```
A plain list also works: `[{"text":"Hello","start":0.1,"end":0.4}]`.

## Notes
- Fonts are free Google Fonts (loaded online). Devanagari words use Mukta, or Kalam in the script style.
- Chrome exports MP4 when it supports it and WebM otherwise. If players seek badly, run `ffmpeg -i in.webm -c copy fixed.webm` to add the duration.

## Test
```
node test.js
```
