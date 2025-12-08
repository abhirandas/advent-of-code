// usage:  bun run solve.ts < input.txt
//         node solve.js < input.txt

import * as readline from 'readline';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

let pos = 50;          // dial starts at 50
let zeros = 0;         // how many times we land on 0

for await (const line of rl) {
  if (!line) continue;               // skip empty lines
  const dir = line[0];               // 'L' or 'R'
  const dist = Number(line.slice(1));

  // one modulo operation handles both directions and wrap-around
  pos = (pos + (dir === 'R' ? dist : -dist)) % 100;
  if (pos < 0) pos += 100;           // keep it in [0,99]

  if (pos === 0) zeros++;
}

console.log(zeros); 