import { performance } from 'perf_hooks';
import fs from 'node:fs/promises';
import { days } from './days/index.js';

/**
 * Reads cli arguments as key/value pairs. If an argument is passed with no value,
 * it will be set as key with a value of undefined.
 * @param {Array} args
 * @returns Object
 */
const parseArgs = (args) => {
    return args.slice(2).reduce((o, a) => {
        o[a.split("=")[0]] = a.split("=")?.[1];
        return o;
    }, {});
}
let args = parseArgs(process.argv);

// To format our output later.
const table = {};

// If we only want to run the puzzle for a single day we can pass it as an argument
// like "node main.js day=3".
if (args?.day) {
    let day = Number(args.day);

    if (0 >= day || day > 12) {
        console.log(`There's only 12 days of christmas, and in this house we start at day 1.`);
        process.exit(1);
    }

    if (day > days.length) {
        console.log(`Haven't gotten to that day yet..`);
        process.exit(1);
    }

    let input = await fs.readFile(`./days/${day}/input.txt`, "utf8");
    for (let [i, puzzle] of days[day - 1].entries()) {
        const start = performance.now();
        const result = puzzle(input);
        const end = performance.now();
        table[`Day ${day}, puzzle ${i + 1}`] = {
            'result': result,
            'execution time (ms)': end - start
        };
    }

} else {
    // If no day was passed we just run all days.
    for (let [day, puzzles] of days.entries()) {

        // And yes I know, this block is now a dupe, I'll fix that later.
        let input = await fs.readFile(`./days/${day + 1}/example.txt`, "utf8");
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
}

console.table(table);

