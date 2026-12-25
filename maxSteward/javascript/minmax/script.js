let friend1= 80;
let friend2= 3;
let friend3= 25;
let friend4= 15;


let youngest = Math.min(friend1, friend2, friend3);
let oldest = Math.max(friend1, friend2, friend3);


console.log(`The youngest friend is ${youngest}`)
console.log(`The oldest friend is ${oldest}`)

// alternatively you could have done this:
// console.log(`The youngest friend is ${Math.min(friend1, friend2, friend3)}`);
// console.log(`The oldest friend is ${Math.max(friend1, friend2, friend3)}`);