// create a function that takes an array of integers, your solution should find the smallest integer


function smallInt(arr) {
  if (arr.lengh === 0) {
  return "gimme a filled array plz"
  }

  let smallest = arr[0];
  
  for(let i = 0; i < arr.length; i++){
    if(typeof arr[i] === 'number'){
      if(arr[i] < smallest) {
        smallest = arr[i]
      }
    }
  }
  return smallest
}

let answer = smallInt([1,2,3,4])
console.log(answer);
