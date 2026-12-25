// tl;dr my understanding: create function that console logs the count of differences detected between 2 strings. We can use string length and characters themselves (at each index)

function checkStrings(str1, str2) {
  // give us a way to track difference count (aka initiate)
  let diff = 0;

  // variable for shorthand reference to each string's length
  let sLength = Math.max(s1.length, s2.length);

  // loop to count each character
  for (let i = 0; i < sLength; i++) {
    // see if i is a matching char between both or not
    if (str1[i] !== str2[i]) {
      // If no match, increase 'diff' by 1
      diff++;
    }
  }

  return `# of differences: ${diff}`;
}

let s1 = "beep boop";
let s2 = "WEEwoo WEEwoo";
console.log(checkStrings(s1, s2));
// console successfully outputs '# of differences: 13'
