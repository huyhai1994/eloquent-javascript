let total = 0, count = 1;
while (count <= 10) {
    total += count;
    count += 1;
}
console.log(total);

/*recursive way*/
const recursiveSum = (input) => {
    if (input <= 1) return input; else return input + recursiveSum(input - 1)
}
console.log(recursiveSum(10))
