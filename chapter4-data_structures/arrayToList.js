function arrayToList(array) {
    if (array === null || array.length === 0) {
        return null;
    }
    return {
        value: array[0], rest: arrayToList(array.slice(1))
    }
}

module.exports = arrayToList;