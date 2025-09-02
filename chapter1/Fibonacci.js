const fibonacci = input => {
    if (input === 1 || input === 0)
        return input
    else
        return fibonacci(input - 1) + fibonacci(input - 2)
}

const numbers = Array.from({length: 11}, (_, i) => i)
const fibonacciSequence = numbers.map(fibonacci)
console.log(fibonacciSequence)

