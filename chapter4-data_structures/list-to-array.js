const getInt = () => Number.parseInt;

const listToArray = (list) => {
    if (list === null) return null;
    if (list.rest === null) {
        return [getInt()(list.value)];
    }
    return [getInt()(list.value), ...listToArray(list.rest)];
}

module.exports = listToArray;