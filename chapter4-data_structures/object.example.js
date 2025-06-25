function arrayToList(array) {
    if (array.length === 0) {
        return null;
    }
    return {
        value: array[0], rest: arrayToList(array.slice(1))
    };
}

console.log(arrayToList([1, 2, 3]));


