function listToArray(list) {
    if (list === null) return null;
    if (list.rest === null) {
        return [Number.parseInt(list.value)];
    }
    return [Number.parseInt(list.value), ...listToArray(list.rest)];
}

module.exports = listToArray;