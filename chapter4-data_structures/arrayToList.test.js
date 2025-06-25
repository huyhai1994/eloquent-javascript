const arrayToList = require('./arrayToList.js')

test('pass null to function', () => expect(arrayToList(null)).toBeNull());

test('pass array of [1]', () => expect(arrayToList([1])).toEqual({value: 1, rest: null}));

test('pass array of [2,3]', () => expect(arrayToList([2, 3]))
    .toEqual({
        value: 2, rest: {
            value: 3, rest: null
        }
    }));
test('pass array of [1,2,3]', () => expect(arrayToList([1, 2, 3]))
    .toEqual({
        value: 1, rest: {
            value: 2, rest: {
                value: 3, rest: null
            }
        }
    }));
test('pass array of [1,2,3,4]', () => expect(arrayToList([1, 2, 3, 4]))
    .toEqual({
        value: 1, rest: {
            value: 2, rest: {
                value: 3, rest: {
                    value: 4,
                    rest: null
                }
            }
        }
    }));
