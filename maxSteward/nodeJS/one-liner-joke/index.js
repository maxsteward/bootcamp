const joke = require('one-liner-joke');

let randomJoke = joke.getRandomJoke
({'exclude_tags': ['dirty', 'racist', 'marriage', 'women', 'flirty', 'attitude']});


console.log(randomJoke)
