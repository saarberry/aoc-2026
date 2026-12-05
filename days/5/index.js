const append = (d, v) => (d === 0) ? v : +`${d}${v}`;
const multiply = (d, v) => d * v;
const divide = (d, v) => Math.floor(d / v);
const replace = (d, r, v) => +`${d}`.replaceAll(r, v);
const octal = (d) => +parseInt(d).toString(8);
const bksp = (d) => +`${d}`.slice(0, -1);

const inputToButtons = (input) => {
    return input
        .split(" ")
        .map((s) => {
            if (s == "[bksp]") return [bksp, []];
            if (s == "[oct]") return [octal, []];
            if (s.includes('->')) return [replace, s.slice(1, -1).split('->').map((i) => +i)];
            if (s.includes('/')) return [divide, [+s.slice(2, -1)]];
            if (s.includes('*')) return [multiply, [+s.slice(2, -1)]];
            return [append, [+s.slice(1, -1)]];
        });
}

const a = (input) => {
    let buttons = inputToButtons(input);
    let displaysPossible = [0];

    // Press each button 3 times for each possible solution
    let displaysToCheck = [0];
    for (let i = 0; 3 > i; i++) {
        let newDisplays = [];

        for (let displayStart of displaysToCheck) {
            for (let button of buttons) {
                let displayResult = button[0](displayStart, ...button[1]);
                if (displaysPossible.indexOf(displayResult) == -1) {
                    displaysPossible.push(displayResult);
                    newDisplays.push(displayResult);
                }
            }
        }

        displaysToCheck = [...newDisplays];
    }
    return displaysPossible.reduce((c, i) => c + i, 0);
}

const b = (input) => {
    let buttons = inputToButtons(input);
    let displaysPossible = [0];

    // Keep pressing buttons until there are no new displays to check
    let displaysToCheck = [0];
    while (displaysToCheck.length > 0) {
        let newDisplays = [];

        for (let displayStart of displaysToCheck) {
            for (let button of buttons) {
                let displayResult = button[0](displayStart, ...button[1]);

                // Limit to  4 possible digits.
                if (
                    9999 >= displayResult &&
                    displaysPossible.indexOf(displayResult) == -1
                ) {
                    displaysPossible.push(displayResult);
                    newDisplays.push(displayResult);
                }
            }
        }

        displaysToCheck = [...newDisplays];
    }
    return displaysPossible.reduce((c, i) => c + i, 0);
}

export default [a, b];