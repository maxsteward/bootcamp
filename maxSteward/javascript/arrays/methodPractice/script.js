

// how do we make this work so EVERY element that STARTS with the word 'apple', any case and ignoring spaces, is filtered into a new lowercase array AND sorted alphabetically?

let examples = ['APPLE', 'Apple Cider', ' applesauce', 'apple pie','green apples']

let test1 = examples
.filter(item => item
    .toLowerCase()
    .trim()
    .startsWith('apple'))
    .map(item => item.toLowerCase()
    .trim())
    
    .sort();

console.log(test1);