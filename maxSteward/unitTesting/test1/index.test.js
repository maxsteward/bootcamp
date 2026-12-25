// template:
// describe("Initial test", () => {
//   test("should pass", () => {});
// });

// describe("Tests for palindrome function", () => {
//   test("isPalindrome should exist", () => {
//     throw Error();
//   });
// });

// F.A.I.L --- lighthearted acronym; "First attempt in learning"

//   .toBe()
//   .toEqual();

const { isPalindrome } = require("../index.js");

describe("Tests for palindrome function", () => {
  test("isPalindrome should exist", () => {
    expect(isPalindrome).toBeDefined();
  });

  test("isPalindrome takes only ONE argument", () => {
    expect(isPalindrome.length).toBe(1);
  });
});
