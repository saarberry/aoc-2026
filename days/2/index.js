const pattern = ["r", "o", "y", "g", "b", "v"];
const startingPoint = "r";

/**
 * This input just needs to be split into an array really.
 * @returns Array<String>
 */
const getInstructions = (input) => {
    return input.split('');
}

/**
 * Distance between two letters in the pattern.
 * @param {String} current
 * @param {String} next
 * @returns Number
 */
const distanceBetweenInstructions = (current, next) => {
    // If they're the same we always have to go a full loop anyway.
    if (current == next) return pattern.length;

    // Otherwise, it's easiest to just modify the pattern to start at the current
    // instruction, then we can just return the index of the next instruction
    // as the distance it needs to go.
    const shiftedPattern = [
        ...pattern.slice(pattern.indexOf(current), pattern.length),
        ...pattern.slice(0, pattern.indexOf(current))
    ];

    return shiftedPattern.indexOf(next);
}

/**
 * What if we just had a little map indexed by each possible two letter combination,
 * that holds the value of the distance between those two points? Wouldn't that be
 * really helpful? I think so at least.
 * {
 *  "rr": 6, "ro": 1, "ry": 2, ...
 *  "or": 5, "oo": 6, "oy": 1, ...
 * }
 */
const instructionDistanceMap = pattern.reduce((o, i) => {
    for (let j of pattern) {
        o[`${i}${j}`] = distanceBetweenInstructions(i, j);
    }
    return o;
}, {});

/**
 * Re-order the instructions to make sure it takes the longest distance to traverse them.
 * @param {Array} instructions
 * @returns Array
 */
const complicateInstructions = (instructions) => {
    // Stealing trick from day one to convert the instructions to a list of
    // nd how often they appear in the set. Each key is an instruction,
    // each value is the amount of times it occurs.
    const occurrenceMap = instructions.reduce((o, i) => {
        if (!(i in o)) o[i] = 0;
        o[i]++;
        return o;
    }, {});

    // Now we can just consult our instruction distance map to see what the
    // next furthest instruction is
    let uniqueInstructions = Object.keys(occurrenceMap);
    let sortedInstructions = [];
    let next = startingPoint;
    while (uniqueInstructions.length > 0) {
        uniqueInstructions.sort((a, b) => instructionDistanceMap[`${next}${b}`] - instructionDistanceMap[`${next}${a}`]);
        next = uniqueInstructions.shift();
        sortedInstructions.push(next);
    }

    // Then we can extend that small array again by adding the count of each instruction
    // as many times as we initially counted them.
    return sortedInstructions.reduce((a, i) => [
        ...a,
        ...Array.from({ length: occurrenceMap[i] }, () => i)
    ], []);
}

/**
 * Run the given instructions and return the distance it takes to traverse them.
 * @param {Array} instructions
 * @returns Number
 */
const executeInstructions = (instructions) => {
    let current = startingPoint;

    // We can just iterate over the instructions and calculate
    // the distance from the current point to the next instruction
    // using our handy distance map.
    return instructions.reduce((traveled, i) => {
        let distance = instructionDistanceMap[`${current}${i}`];
        current = i;
        return traveled + distance;
    }, 0);
}

const a = (input) => {
    const instructions = getInstructions(input);
    return executeInstructions(instructions);
}

const b = (input) => {
    const instructions = getInstructions(input);
    return executeInstructions(complicateInstructions(instructions));
}

export default [a, b];