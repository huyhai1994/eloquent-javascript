let obj = {
    a: "a", b: "b", c: "sdasd", d: "d", e: "e",
}

console.log("c" in obj)
console.log(Object.keys(obj));
console.log(Object.values(obj));


const cars = {Toyota: 'camry', Ford: 'Fiesta', Honda: 'Civic'};
console.log(Object.values(cars));


Object.values(cars).forEach(value => console.log(value));