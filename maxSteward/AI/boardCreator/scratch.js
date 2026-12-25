function boardCreator(s, n) {
  // argument s: size of the board (s x s)
  // argument n: number of queens

  arr = []; // initialize the array
  // Check number of queens and gives an error if too many queens were provided
  if (n > 8) {
    throw new Error("Cannot have more than 8 queens!");
  }

  // Creates check board
  for (let i = 0; i < s; i++) {
    arr.push([]);
    for (let j = 0; j < s; j++) {
      arr[i].push(null);
    }
  }

  // Assigning the queens
  for (let q = 1; q < n + 1; q++) {
    let queen_x, queen_y;
    // Roll a dice to determine queen position until the spot is not taken
    do {
      queen_x = Math.floor(Math.random() * s);
      queen_y = Math.floor(Math.random() * s);
    } while (arr[queen_x][queen_y] !== null);
    arr[queen_x][queen_y] = { order: q, name: `Queen ${q}` };
  }
  return arr;
}

module.exports = boardCreator;
