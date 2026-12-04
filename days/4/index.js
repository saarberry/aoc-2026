const solveBarcode = (barcode) => {
    let occurrences = barcode.split("").reduce((o, c, i) => {
        if (c == "?") return o;
        if (!o.hasOwnProperty(c)) o[c] = [];
        o[c].push(i);
        return o;
    }, {});
    let solution;

    // Our pattern needs to be, at minimum, the length of each individual
    // colour, and at maximum the whole length of the barcode.
    let pattern = {};
    let requiredColours = Object.keys(occurrences);
    a: for (let i = requiredColours.length; barcode.length >= i; i++) {
        // To check if we can make a solution with a length of i, we'll
        // first check which colour would go where by using modulo. This
        // also helps check repeating positions, which we can skip (like
        // if r is in position 3, 6, and 9, and our current i is 3, then
        // they're all in the same position in the solution. If i is 4
        // however, they're all in unique positions again)
        // The solution object will hold the position as key, and the
        // colour that goes there as value ({1: r, 4: g, 5:b, ...})
        pattern = {};
        const colourCount = requiredColours.length;
        let coloursSolved = 0;
        b: for (let colour in occurrences) {
            c: for (let position of occurrences[colour]) {
                let requiredPosition = position % i;

                // If this position is already taken by a colour
                // that isn't the one we're checking, we can stop
                // attempting this solution; it's not possible.
                if (
                    pattern.hasOwnProperty(requiredPosition) &&
                    pattern[requiredPosition] !== colour) {
                    break b;
                }

                pattern[requiredPosition] = colour;
            }

            coloursSolved++;
        }

        // If we managed to solve for all colours, we have a solution.
        if (coloursSolved == colourCount) {
            // Just catch the case where the pattern is only question marks
            // and no actual colour.
            let minLength = i;
            if (minLength == 0) minLength = 1;

            solution = { barcode, pattern, minLength };
            break a;
        }
    }

    return solution;
}

const a = (input) => {
    const barcodes = input.split(/\r?\n/);
    let solutions = [];

    for (let barcode of barcodes) {
        solutions.push(solveBarcode(barcode));
    }

    // Now, we just want the numeric answer to what the shortest possible solution
    // is, which should be the highest key in the solution +1.
    return solutions.reduce((c, s) => c + s.minLength, 0);
}

const b = (input) => {
    const barcode = input.split(/\r?\n/).join("");
    let solution = solveBarcode(barcode);
    return solution.minLength;
}

export default [a, b];