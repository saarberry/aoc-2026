import fs from 'node:fs/promises';

const data = await fs.readFile("input.txt", "utf8");
const counts = data
    .split(/\r?\n/)                 // split input by newline to an array (example had goofy breaks, regex solves, its whatevs)
    .reduce((o, id) => {            // reduce it to an object that holds each id as key, occurence count as value
        if (!(id in o)) o[id] = 0;
        o[id]++;
        return o;
    }, {});

const countMap = []; // Intermediate array so we can sort id's by occurrence
for (let id in counts) countMap.push({ id, count: counts[id] }); // [{id: 1, count: 5}, {id: 2, count: 3}, ...]

const sortedOccurrences = countMap
    .sort((a, b) => b.count - a.count)  // Then we can simply sort by count
    .map(o => o.id);                    // And just flatten it to an array of ID's.

console.log('most occurring 3 ids multiplied', sortedOccurrences.slice(0, 3).reduce((a, b) => a * b, 1));
console.log('least occurring 3 ids multiplied', sortedOccurrences.slice(-3).reduce((a, b) => a * b, 1));
