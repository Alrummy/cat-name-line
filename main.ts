// make.fun entry writer: plain Node.js (CommonJS), no dependencies.
const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The joke: a cat named after a soft rice cake claims ownership of every object I care about, keyboard first.
const text =
  'Mochi \u2014 she arrived small, white, round and soft, and she has sat on everything I love ever since, starting with my keyboard.\n';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, { encoding: 'utf8' });
