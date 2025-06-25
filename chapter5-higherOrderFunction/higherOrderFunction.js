const inventory = [
    {name: "apples", quality: 2},
    {name: "bananas", quality: 0},
    {name: "cherries", quality: 5},
]

const isCherries = (fruit) => fruit.name === 'cherries';

console.log(`cherries`, inventory.find(isCherries))


