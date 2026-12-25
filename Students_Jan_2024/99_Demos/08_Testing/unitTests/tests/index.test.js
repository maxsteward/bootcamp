
const { isPalindrome } = require('../index.js');

// describe('Initial Test', () => {
//     //First test
//     test("Should pass", () => {
//     })
// })


describe("Tests for palindrome function", () => {

    test("isPalindrome should exist", () => {
            //meat of tests goes here
            expect(isPalindrome()).toBeDefined()   
    })


    test("isPalindrome takes only ONE argument", () => {
        expect(isPalindrome.length).toBe(1);
    })

})

describe("Testing isPalindrome for data types", () => {

    //Expect a number argument to fail
    test("Expect a number argument to fail", () => {
        expect(isPalindrome(123)).toBe(false)
    })

    test("Expect a boolean argument to fail", () => {
        expect(isPalindrome(true)).toBe(false)
        expect(isPalindrome(false)).toBe(false)
    })

    test("Expect an array argument to fail", () => {
        expect(isPalindrome([])).toBe(false)
    })


})


describe("Testing to see if basic palindrome", () => {

    test("Should pass with racecar", () => {
        expect(isPalindrome('racecar')).toBe(true)
    })

    test("Should pass with mom", () => {
        expect(isPalindrome('Mom')).toBe(true)
    })

    test("Should fail with apple", () => {
        expect(isPalindrome('apple')).toBe(false)
    })


})



describe('Testing to see if outlier palindrome', () => {

    test("Should pass with 'madam im adam'", () => {
        expect(isPalindrome('madam im adam')).toBe(true);
    })

    test("Should pass with 'Madam I'm Adam'", () => {
        expect(isPalindrome('Madam I\'m Adam')).toBe(true);
    })

    test("Should pass with 'Red rum sir, is murder", () => {
        expect(isPalindrome('Red rum, sir, is murder')).toBe(true)
    })


    test("Should fail with Race car's", () => {
        expect(isPalindrome('Race car\'s')).toBe(false)
    })

})


describe("Testing a really long palindrome", () => {

    let sentence = `Are we not pure? "No, sir!" Panama's moody Noriega brags.
    "It is garbage!" Irony dooms a man-a prisoner up to new era.`

    test("Should pass with 'Panama' statement", () => {
        expect(isPalindrome(sentence)).toBe(true)
    })

    test("Should fail with 'Panama' statement when removing some of sentence", () => {
        expect(isPalindrome(sentence.slice(1, sentence.length))).toBe(false)
    })

})