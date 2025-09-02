const isEven = num => {return num % 2 === 0};

console.log(isEven(2))

function double(x) {
    return x * 2;
}

function square(x) {
    return x * x;
}

function process(n) {
    const d = double(n);
    const s = square(n);
    console.log(`double: ${d}, square: ${s}`);
}

process(3);
