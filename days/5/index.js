let display = 0;

/**
 * love javascript. Don't wanna keep typing number when I'm
 * flipping this thing to a string and back and whatever.
 * @param {Whatever} value
 */
const setDisplay = (value) => {
    display = Number(value);
}

const append = (value) => (display === 0) ? setDisplay(value) : setDisplay(`${display}${value}`);
const multiply = (value) => setDisplay(display * value);
const divide = (value) => setDisplay(Math.floor(display / value));
const replace = (r, value) => setDisplay(`${display}`.replaceAll(`${r}`, `${value}`));
const octal = () => setDisplay(parseInt(display).toString(8));
const bksp = () => setDisplay(`${display}`.slice(0, -1));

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

const combineButtons = (buttons) => {
    let combinations = [];
    for (let x of buttons) {
        combinations.push([x]);
        for (let y of buttons) {
            combinations.push([x, y]);
            for (let z of buttons) {
                combinations.push([x, y, z]);
            }
        }
    }

    return combinations;
}

const a = (input) => {
    let buttons = inputToButtons(input);
    let buttonCombinations = combineButtons(buttons);

    let displayResults = buttonCombinations.map((combination) => {
        display = 0;
        for (let button of combination) {
            button[0](...button[1]);
        }
        return display;
    });

    let uniqueDisplayResults = [...new Set(displayResults)];
    return uniqueDisplayResults.reduce((c, i) => c += i, 0);
}

const b = (input) => {
    return 1;
}

export default [a, b];