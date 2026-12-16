// Timing + line-grouping logic, shared by index.html and test.js (no DOM here).

// Accepts [{text,start,end}] or Whisper JSON ({segments:[{words:[{word,start,end}]}]}).
function parseTranscript(obj) {
  const arr = Array.isArray(obj) ? obj : (obj.segments || []).flatMap(s => s.words || []);
  return arr
    .map(w => ({ text: String(w.text ?? w.word ?? '').trim(), start: +w.start, end: +w.end }))
    .filter(w => w.text && w.end >= w.start);
}

// Break words into caption lines: max chars, max words, sentence end, or a pause.
function groupLines(words, maxChars = 24, maxWords = 99, gap = 0.6) {
  const lines = [];
  let cur = [];
  for (const w of words) {
    const prev = cur[cur.length - 1];
    const len = cur.reduce((n, x) => n + x.text.length + 1, 0) + w.text.length;
    if (cur.length && (len > maxChars || cur.length >= maxWords || w.start - prev.end > gap || /[.!?।]$/.test(prev.text))) {
      lines.push(cur);
      cur = [];
    }
    cur.push(w);
  }
  if (cur.length) lines.push(cur);
  return lines.map(ws => ({ words: ws, start: ws[0].start, end: ws[ws.length - 1].end }));
}

// Line on screen at time t; it stays up to `hold` seconds after its last word.
function lineAt(lines, t, hold = 0.6) {
  let i = -1;
  for (let k = 0; k < lines.length && lines[k].start <= t; k++) i = k;
  if (i < 0 || t > lines[i].end + hold) return null;
  return { line: lines[i], index: i };
}

// 0..1 through a word; `dur` overrides the word's own length (e.g. a 0.2s fade).
function progress(w, t, dur) {
  const d = dur ?? Math.max(w.end - w.start, 0.001);
  return Math.min(1, Math.max(0, (t - w.start) / d));
}

// Evenly timed placeholder words, used until a real transcript is loaded.
function demoWords(text, duration) {
  const ws = text.split(/\s+/).filter(Boolean);
  const step = duration / ws.length;
  return ws.map((w, i) => ({ text: w, start: i * step, end: i * step + step * 0.9 }));
}

if (typeof module !== 'undefined') module.exports = { parseTranscript, groupLines, lineAt, progress, demoWords };
