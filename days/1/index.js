import fs from 'node:fs/promises';

/**
 * Reads the input file, and converts it to an array of ID's sorted from
 * most occurring to least occurring.
 * @returns Array<String>
 */
const getSortedListOfOcurrences = async (file) => {
    const data = await fs.readFile(file, "utf8");
    const counts = data
        .split(/\r?\n/)                 // split input by newline to an array (example had goofy breaks, regex solves, its whatevs)
        .reduce((o, id) => {            // reduce it to an object that holds each id as key, occurence count as value
            if (!(id in o)) o[id] = 0;
            o[id]++;
            return o;
        }, {});

    const countMap = []; // Intermediate array so we can sort id's by occurrence
    for (let id in counts) countMap.push({ id, count: counts[id] }); // [{id: 1, count: 5}, {id: 2, count: 3}, ...]

    return countMap
        .sort((a, b) => b.count - a.count)  // Then we can simply sort by count
        .map(o => o.id);                    // And just flatten it to an array of ID's.
}

const a = async (file) => {
    let sortedOccurrences = await getSortedListOfOcurrences(file);
    return sortedOccurrences.slice(0, 3).reduce((a, b) => a * b, 1); // Most occurring 3 ids multiplied
}

const b = async (file) => {
    let sortedOccurrences = await getSortedListOfOcurrences(file);
    return sortedOccurrences.slice(-3).reduce((a, b) => a * b, 1); // Least occurring 3 ids multiplied
}

export default { a, b };