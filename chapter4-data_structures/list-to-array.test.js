const listToArray = require('./list-to-array.js')

describe('test function listToArray', () => {
// test for passing null to function , expect null as output
    test('pass null to function, result null', () => {
        expect(listToArray(null)).toBe(null);
    })

// test for passing {value: 1, rest:null} return [1]
    test('test for passing {value: 1, rest:null} return [1]', () => {
        expect(listToArray({
            value: 1, rest: null
        })).toStrictEqual([1]);
    })

// test for passing {value: 1, rest:{value: 2, rest:null} return [1,2]
    test('test for passing {value: 1, rest:{value: 2, rest:null} return [1,2]', () => {
        expect(listToArray({
            value: 1, rest: {
                value: 2, rest: null
            }
        })).toStrictEqual([1, 2])
    })

// test for passing {value: 1, rest:{value: 2, rest:{value: 3, rest: null}} return [1,2,3]
    test("test for passing {value: 1, rest:{value: 2, rest:{value: 3, rest: null}} return [1,2,3]", () => {
        expect(listToArray({
            value: 1, rest: {
                value: 2, rest: {
                    value: 3, rest: null
                }
            }
        })).toStrictEqual([1, 2, 3])
    })

})
