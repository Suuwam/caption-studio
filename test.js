// node test.js
const assert = require('assert');
const { parseTranscript, wordsToText, textToWords, groupLines, lineAt, progress, demoWords } = require('./engine.js');

// Whisper JSON and plain arrays both parse; empty words dropped.
const whisper = { segments: [{ words: [{ word: ' Hello', start: 0, end: 0.4 }, { word: ' ', start: 0.4, end: 0.4 }] }, { words: [{ word: 'world.', start: 0.5, end: 1 }] }] };
assert.deepStrictEqual(parseTranscript(whisper).map(w => w.text), ['Hello', 'world.']);
assert.strictEqual(parseTranscript([{ text: 'hi', start: 1, end: 2 }])[0].start, 1);

const w = (text, start, end) => ({ text, start, end });
// Sentence end, char limit, word limit and pauses each start a new line.
assert.strictEqual(groupLines([w('One.', 0, 1), w('Two', 1, 2)]).length, 2);
assert.strictEqual(groupLines([w('aaaaaaaaaa', 0, 1), w('bbbbbbbbbb', 1, 2), w('cccccccccc', 2, 3)], 24).length, 2);
assert.strictEqual(groupLines([w('a', 0, 1), w('b', 1, 2), w('c', 2, 3), w('d', 3, 4)], 99, 3).length, 2);
assert.strictEqual(groupLines([w('a', 0, 1), w('b', 5, 6)]).length, 2);

const lines = groupLines([w('Hi', 1, 2), w('there.', 2, 3), w('Next', 5, 6)]);
assert.strictEqual(lineAt(lines, 0.5), null);          // before first word
assert.strictEqual(lineAt(lines, 2.5).index, 0);
assert.strictEqual(lineAt(lines, 3.4).index, 0);       // held briefly after the line
assert.strictEqual(lineAt(lines, 4.5), null);          // hidden in the long pause
assert.strictEqual(lineAt(lines, 5.5).index, 1);

assert.strictEqual(progress(w('x', 1, 2), 0.5), 0);
assert.strictEqual(progress(w('x', 1, 2), 1.5), 0.5);
assert.ok(Math.abs(progress(w('x', 1, 2), 1.1, 0.2) - 0.5) < 1e-9);
assert.strictEqual(progress(w('x', 1, 2), 9), 1);

assert.strictEqual(demoWords('a b c d', 8)[2].start, 4);

// Editor text round-trips, keeps keywords and Devanagari, sorts by time, rejects bad lines.
const ed = [w('नमस्ते', 0, 0.5), { ...w('साथी', 0.6, 1), key: true }];
assert.deepStrictEqual(textToWords(wordsToText(ed)), [{ ...ed[0], key: false }, ed[1]]);
assert.strictEqual(textToWords('2 3 b\n\n0 1 a')[0].text, 'a');
assert.throws(() => textToWords('0.5 hello'), /line 1/);
assert.throws(() => textToWords('2 1 x'), /before start/);
console.log('engine ok');
