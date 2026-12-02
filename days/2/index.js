import fs from 'node:fs/promises';

const pattern = ["r", "o", "y", "g", "b", "v"];

/**
 * Reads the input file, and just splits it to get an array of all the instructions.
 * @returns Array<String>
 */
const getInstructions = async (file) => {
    const data = await fs.readFile(file, "utf8");
    return data.split('');
}

const a = async (file) => {
    const instructions = await getInstructions(file);
    let distance = 0;   // how far we've traveled along the pattern
    let i = 0;          // current index for the pattern array

    const move = () => {
        i++;
        distance++;
        if (i > pattern.length - 1) i = 0;
    }

    for (let next of instructions) {
        // According to the example, the instruction is for the NEXT light in the pattern, so even though
        // it might indicate that we want to go to r, and we're already at r, we gotta traverse to the next r.
        // I imagine just traveling first whenever iterating to a new instruction is the easiest way to fix that.
        move();
        while (pattern[i] !== next) {
            move();
        }
    }

    // That should be all I guess?
    return distance;
}

export default { a }