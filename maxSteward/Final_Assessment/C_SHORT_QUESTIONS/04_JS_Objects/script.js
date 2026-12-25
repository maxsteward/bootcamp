// As-is, the apple object:
const apple = {
  type: "Granny Smith",
  weight: 4,
};

// but now we want to mirror or 'spread' its properties to orange.
// I understand the spread operator to be a "real-time copy and paste".
let orange = {
  ...apple,
};

// It lets you easily swap values for keys that two objects have in common
// meanwhile, you can leave identical properties alone. Ex: weight of both is 4
// Similar to option + shift + down arrow, but dynamic
orange.type = "Clementine";

// Trying it out: expecting "Granny Smith" and "Clementine" respectively
console.log("Apple:", apple.type);
console.log("Orange:", orange.type);

// indeed!
// Apple: Granny Smith script.js:29
// Orange: Clementine script.js:30

// tested this too just to be sure
var school_a = { name: "UTexas", place: "Austin" };
var school_b = { name: "UTexas", place: "Austin" };

console.log(school_a == school_b);
