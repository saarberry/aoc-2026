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
 * @returns Number
 */
const a = (input) => {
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

const b = (input) => {
    return 1;
}

export default [a, b];