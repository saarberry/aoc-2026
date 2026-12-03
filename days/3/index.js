const a = (input) => {
    // Convert the input to a multidimensional array for easy traversing.
    // [
    //  [".", "#", "#"],
    //  ["#", "#", "."],
    //  [".", "#", "#"],
    //  ...
    // ]
    const data = input.split(/\r?\n/).map(l => l.split(""));
    let squares = 0;

    for (let [i, row] of data.entries()) {
        for (let [j, pos] of row.entries()) {
            // When we find a tree
            if (pos == "#") {
                // We'll then loop through the remaining positions in the row
                // to find all other trees to the right of our tree.
                for (let n = j + 1; row.length > n; n++) {
                    // Because any tree we find here could be a potential corner
                    // of a square. We just have to check down the rows the same
                    // distance to verify.
                    // console.log(`Testing if ${i}.${j}, ${i}.${n}, ${i + (n - j)}.${j}, ${i + (n - j)}.${n} is square:`);
                    // console.log(`${data[i][j]}, ${data[i][n]}, ${data?.[i + (n - j)]?.[j]}, ${data[i + (n - j)]?.[n]}`);
                    if (
                        row[n] == "#" &&
                        data?.[i + (n - j)]?.[j] == "#" &&
                        data?.[i + (n - j)]?.[n] == "#"
                    ) {
                        squares++;
                    }
                }
            }
        }
    }

    return squares;
}

const b = (input) => {
    const data = input.split(/\r?\n/).map(l => l.split(""));
    let squares = 0;

    for (let [i, row] of data.entries()) {
        for (let [j, pos] of row.entries()) {
            // When we find a tree
            if (pos == "#") {
                // We now not just have to loop through the remaining row, but through
                // everything to the right & below our current tree.
                for (let m = i; data.length > m; m++) {
                    for (let n = j + 1; row.length > n; n++) {
                        // Checking this direction, we assume that the tree at pos is
                        // the "top left" corner of our square, and that the first
                        // tree we run in to next will function as the top right one.
                        // ALSO we're going to name the corners before I go insane:
                        // a..b
                        // ....
                        // c..d
                        let dx = m + (n - j);
                        let dy = n - (m - i);
                        let cx = dx - (m - i);
                        let cy = dy - (n - j);
                        if (
                            data[m][n] == "#" &&
                            dx >= 0 && dx < data.length &&
                            dy >= 0 && dy < row.length &&
                            cx >= 0 && cx < data.length &&
                            cy >= 0 && cy < row.length &&
                            data?.[dx]?.[dy] == "#" &&
                            data?.[cx]?.[cy] == "#"
                        ) {
                            squares++;
                        }
                    }
                }
            }
        }
    }

    return squares;
}

export default [a, b];