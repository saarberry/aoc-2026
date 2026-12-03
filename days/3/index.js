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
    return 1
}

export default [a, b];