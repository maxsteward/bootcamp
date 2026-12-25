[Back to Goals](./00_goals.md)

## NPM/Node - Homework #2

### Objective:

In this homework exercise, you will create a Node.js program that utilizes the `harry-potter-spells` npm package to look up and display information about various Harry Potter spells.

Go ahead and read through the documentation
[harry-potter-spells Documentation](https://www.npmjs.com/package/harry-potter-spells)

After reading through the documentation and **BEFORE** beginning below try to answer the following questions:

1. How do we import the `harry-potter-spells` module into our Node.js project?
2. How do we see what the package contains? 
3. What type of information does the `harryPotterSpells.random()` method return?
4. How can we access and print a random spell using the `harry-potter-spells` module?
5. What does the `harryPotterSpells.all` method return, and in what format?
6. How do we view the list of all Harry Potter spells using the `harry-potter-spells` module?
7. What is the purpose of the `harryPotterSpells.spell(input)` method?

### Steps:

1. Create a New Node.js Project:

```bash 
# Create a new directory for the project
mkdir harry-potter-homework

cd harry-potter-homework

# Create your entry point 
touch index.js

# Initialize the project and create package.json
npm init -y` 

```

2. Install the `harry-potter-spells` Package:

```bash 
# Install the harry-potter-spells package
npm install harry-potter-spells
``` 

3. Create an `index.js` File:

```bash
# Create the index.js file
touch index.js
``` 

4. Write Code to Use Each Method:

```javascript 
// index.js
const harryPotterSpells = require('harry-potter-spells');

// Get a random spell
const randomSpell = harryPotterSpells.random();
console.log('Random Spell:', randomSpell);

// Get all spells
const allSpells = harryPotterSpells.all;
console.log('All Spells:', allSpells);

// Get a specific spell by name
const specificSpell = harryPotterSpells.spell('Expelliarmus');
console.log('Specific Spell:', specificSpell);
``` 

5. Run and Test Your Program:

```bash
# Run the Node.js program
node index.js
``` 

6. Observe the output in the console, which should display information about a random spell, all spells, and a specific spell ('Expelliarmus').

7. Enhancements (Creative - Magical Duel):

    Modify your `index.js` file to include a magical duel between two randomly selected spells:

  ```javascript
  // index.js
  const harryPotterSpells = require('harry-potter-spells');

  // Function to determine the winner based on ASCII value of the first letter
  function determineWinner(spell1, spell2) {
    const charCode1 = spell1.name.charCodeAt(0);
    const charCode2 = spell2.name.charCodeAt(0);

    if (charCode1 > charCode2) {
      return spell1.name + ' wins!';
    } else if (charCode1 < charCode2) {
      return spell2.name + ' wins!';
    } else {
      return 'It\'s a tie!';
    }
  }

  // Get two random spells
  const spell1 = harryPotterSpells.random();
  const spell2 = harryPotterSpells.random();

  // Display information about the spells
  console.log('Spell 1:', spell1);
  console.log('Spell 2:', spell2);

  // Determine the winner of the magical duel
  const winner = determineWinner(spell1, spell2);
  console.log('Winner:', winner);
  ``` 

---
---