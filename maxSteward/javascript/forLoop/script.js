

// for (let i = 0; i < 5; i++) {
//     // what we want to happen each time it loops
// }

// the above is 3 parts:
// starting at zero for the *initialExpression*
// i < 5 can be read as "as long as the number is less than 5, then it will keep looping" this is called a *conditionExpression
// incrementExpression is the i++
// is one less than 5? continue is two less than 5, continue? is three less than 5, etc 
// when it gets to 5, it stops the loop because the condition is not met



// for (let i = 0; i < 32; i+=8) {
//     console.log(i)
// }

// // add 8 and assign it back to i on next pass
// // plus sign means add 8, equal sign means assign 8 back to i

// for (let donuts =1; donuts < 10; donuts++)

// if(donuts % 2 === 0 ) {
// // if donuts divided by two has no remainder, it's even (true) and will get squared
// console.log(`The square of ${donuts} is ${donuts * donuts}`)}

// else {
// console.log(`The square of ${donuts} is ${donuts * donuts * donuts}`)
// }

function forLoop() {
    for (let i = 1; i < 20; i++) {}
  }
  
  // alt: const forLoop = () => {}
  
  if (i % 3 === 0) {
    // if i divided by 3 has no remainder, print 'fizz'
    console.log(`Fizz`);
  } else if (i % 5 === 0) {
    console.log(`Buzz`);