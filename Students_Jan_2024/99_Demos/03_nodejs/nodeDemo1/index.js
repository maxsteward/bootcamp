// get a reference to the module one-liner-joke
const oneLinerJoke = require('one-liner-joke');

// get a random joke from one-liner-joke module
   // and exclude some objectionable jokes
let randomJoke = oneLinerJoke.getRandomJoke(
  {exclude_tags: ['dirty', 'racist'] }
);

console.log(randomJoke.body);
