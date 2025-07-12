import {SCRIPTS} from "./scripts.js"

function greaterThan(n) {
    return m => m > n;
}


let greaterThan10 = greaterThan(10);

console.log(greaterThan10(100));

["A", "B"].forEach(l => console.log(l))


function map(array, transform) {
    let mapped = [];
    for (let element of array) {
        mapped.push(transform(element));
    }
    return mapped;
}

function filter(array, test) {
    let passed = [];
    for (let element of array) {
        if (test(element)) {
            passed.push(element)
        }
    }
    return passed;
}

let rtlScripts = SCRIPTS.filter(s => s.direction === "rtl")
console.log(rtlScripts, s => s.name)

function reduce(array, combine, start = 0) {
    let current = start;
    for (let element of array) {
        current = combine(current, element);
    }
    return current;
}

console.log(reduce([1, 2, 3, 4], (a, b) => a + b))
