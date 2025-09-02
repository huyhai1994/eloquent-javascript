const readLine = require('readline')

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter something: ', (answer) => {
    console.log(`You entered: ${answer}`);
    rl.close();
});

console.log(Math.max(10, 1))
