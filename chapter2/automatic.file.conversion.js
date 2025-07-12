/*
/!**
 * Short-Circuiting of Logical Operators
 *
 *
 * *!/
const isFalsy = (value) => {
    return !value;
}
console.log(`is Falsy ${isFalsy(null)}`) // true
console.log(`is Falsy ${isFalsy(0)}`) // true
console.log(`is Falsy ${isFalsy(!undefined)}`) // true
console.log(`is Falsy ${isFalsy([])}`) // true

console.log(null || undefined)
console.log("Huy" || "Hai")
console.log(-0 ?? [])

console.log(typeof null)
console.log(typeof undefined)

*/

// undefined , null


let a;

console.log(a)

function abc(number1, number2) {
    console.log(number1, number2);
}

abc();


let abcd = abc();

console.log(abcd)
// javascript object : key & value
const obj = {
    a: "aawdawdawd",
    b: "b"
}

console.log(obj.a.toString()) // x undefined.something


let b = null;
console.log(null?.toString())
console.log(undefined?.toString())
