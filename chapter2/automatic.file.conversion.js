/**
 * Short-Circuiting of Logical Operators
 *
 *
 * */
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

