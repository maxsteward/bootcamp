//
Using JavaScript, write a program that returns the numbers from 5 to 100. But for multiples of 5 print “Doggy” instead of the number and for the multiples of 7 print “Horse”. For numbers which are multiples of both 5 and 7 log “Doggy Horse”.  You have 25 min

const doggyHorse = () => {

    const array = Array(100)
    .fill(1)
    .map((n, i) => n + i);
  
  console.log(array);


let multFive = (num % 5 === 0)
let multSeven = (num % 7 === 0)
let both = (num % 5 === 0) && (num % 7 === 0)



if multFive
print "Doggy"

if multSeven
print "Horse"

if both
print "Doggy" + " Horse"

    return

}


