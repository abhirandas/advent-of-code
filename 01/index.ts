

import * as readline from 'readline';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

let pos = 50;          
let zeros = 0;         

for await (const line of rl) {
  if (!line) continue;               
  const dir = line[0];               
  const dist = Number(line.slice(1));


  pos = (pos + (dir === 'R' ? dist : -dist)) % 100;
  if (pos < 0) pos += 100;           

  if (pos === 0) zeros++;
}

console.log(zeros); 