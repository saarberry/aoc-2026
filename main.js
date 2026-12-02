import { performance } from 'perf_hooks';
import fs from 'node:fs/promises';
import { days } from './days/index.js';

const table = {};
for (let [day, puzzles] of days.entries()) {
    let input = await fs.readFile(`./days/${day + 1}/input.txt`, "utf8");

    for (let [i, puzzle] of puzzles.entries()) {
        const start = performance.now();
        const result = puzzle(input);
        const end = performance.now();
        table[`Day ${day + 1}, puzzle ${i + 1}`] = {
            'result': result,
            'execution time (ms)': end - start
        };
    }
}

console.table(table);

