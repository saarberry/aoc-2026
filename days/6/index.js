const inputToConnections = (input) => {
    // Start by converting the input to an actual object.
    let connections = input
        .split(/\r?\n/)
        .reduce((o, line) => {
            let [point, connections] = line.split('-');
            o[point] = connections.split(',');
            return o;
        }, {});

    // Complete the object by making sure connections are
    // registered both ways.
    for (let id in connections) {
        for (let connection of connections[id]) {
            if (!connections[connection]) connections[connection] = [];
            if (!connections[connection].includes(id)) connections[connection].push(id);
        }
    }

    return connections;
}

/**
 * We're asked to find "the center of the grid", but I'm ngl,
 * I don't even know how to construct such a grid. I'm just
 * going to find a corner (a point with 2 connections), and
 * then check what point connects to both of those points.
 * That points other 2 points should then traverse us diagonally
 * through the grid I think, until we run out of points. Maybe
 * we can then just grab the middle number of that set and it'll
 * be the center question mark?
 * @param {String} input
 * @returns {Number}
 */
const a = (input) => {
    let connections = inputToConnections(input);

    // Now I want the first corner (point that only has 2 connections).
    let points = Object.keys(connections);
    let corner = points.find(id => connections[id].length == 2);

    // Then we can start building the diagonal. I KNOW THE PUZZLE SAID ORTHOGONAL,
    // but their visual thingy makes it look diagnoal, so I call it diagonal, sorry.
    let diagonal = [corner];
    let neighbours = [...connections[corner]];

    // Keep traversing the chart until we run out of neighbours.
    while (neighbours.length > 0) {
        // The next point needs to be shared between the neighbours,
        // but it also shouldn't be our previous point in the diagonal.
        // We don't want to go backwards of course.
        let next = connections[neighbours[0]]
            .find(id => id != diagonal.at(-1) && connections[neighbours[1]].includes(id));

        diagonal.push(next);

        // The next neighbours we need to check will be the 2 connections
        // our next point has that aren't our previous neighbours.
        neighbours = connections[next].filter(id => !neighbours.includes(id));
    }

    // Surely the resulting diagonal array HAS to be uneven, so we can just divide
    // length by 2, floor it, and that should be the middle index?
    return Number(diagonal[Math.floor(diagonal.length / 2)]);
}

/**
 * So, now we get given the coordinates for 3 points on the map:
 *   1: [47, 30]
 *   2: [29, 59]
 *   3: [56, 35]
 * And we get asked to solve for the coordinates of point 2026. I think
 * my diagonally traversing solution could still work for this? I could
 * work out the diagonals that go through each of the given points, for
 * which the diagonals of 1 and 3 should share a common point, and the
 * diagonals of 2 should run into the neighbours of the other 2 (which I
 * use to traverse the diagonals anyway), so then I should be able to fill
 * in a bunch of coordinates? Maybe 2026 is already in that list? idk.
 * @param {String} input
 * @returns {Array}
 */
const b = (input) => {
    let connections = inputToConnections(input);

    const solution = {
        "1": [47, 30],
        "2": [29, 59],
        "3": [56, 35],
    };

    // Lets start from point one, we only know its linear neighbours, and
    // we don't even know what order they're in, so we have to compare all
    // of the possible pairs to see if they have a shared neighbour
    const getAdjacentNeighboursForPoint = (point) => {
        return connections[point]
            .flatMap((neighbour, i) => {
                return connections[point]
                    .slice(i + 1)
                    .map(otherNeighbour => [neighbour, otherNeighbour]);
            })
            .filter(neighbours => {
                return connections[neighbours[0]]
                    .some(id => id != point && connections[neighbours[1]].includes(id));
            });
    }

    let diagonals = { "1": [], "2": [], "3": [], "2026": [] };
    for (let point in diagonals) {
        for (let neighbours of getAdjacentNeighboursForPoint(point)) {
            let diagonal = [point];
            while (neighbours.length == 2) {
                let next = connections[neighbours[0]]
                    .find(id => id != diagonal.at(-1) && connections[neighbours[1]].includes(id));

                diagonal.push(next);
                neighbours = connections[next].filter(id => !neighbours.includes(id));
            }

            diagonals[point].push(diagonal);
        }
    }

    console.log(diagonals);

    // Cool, now we have 4 diagonals coming out of all 3 points. Two of
    // these from 1 and 3 should intersect each other, and maybe 2026
    // intersects with those as well? Or perhaps it intersects 2; either way
    // something needs to intersect somewhere, and if we can figure out where,
    // we should be able to math out the other coordinates of the diagonals.
    for (let pointA in diagonals) {
        for (let pointB in diagonals) {
            if (pointA != pointB) {
                for (let da of diagonals[pointA]) {
                    for (let db of diagonals[pointB]) {
                        let dai = da.findIndex(a => db.includes(a));
                        let dbi = (da == -1 ? -1 : db.findIndex(b => da.includes(b)));
                        if (dai > -1 && dbi > -1) {
                            console.log(`The diagonals of ${pointA} and ${pointB} intersect at point ${da[dai]}; ${dai} steps away from ${pointA}, and ${dbi} steps away from ${pointB}`);
                        }
                    }
                }
            }
            // if (
            //     pointA != pointB &&
            //     diagonals[pointA].some(a => {
            //         return (a.some(aa => diagonals[pointB].some(b => b.includes(aa))));
            //     })
            // ) {
            //     console.log(`${pointA} and ${pointB} intersect.`);
            // }
        }
    }

    return [0, 0];
}

export default [a, b];


