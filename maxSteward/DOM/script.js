// // document.addEventListener('DomContentLoaded', function() {
// // // all the DOM we want to manipulate

// // document.querySelector('li:nth-of-type(2)');

// // let secondLi = secondLi.setAttribute('scr', 'completed');

// // })

// // document.querySelector("ul").addEventListener("click", function () {
// //     console.log("I have been clicked");
// //   });

// //   Instead of selecting the ul, how do you rewrite the code so it selects "ul li" and only logs "I have been clicked" when you click on the second "li"?
// // NOTE: Make sure to comment out your code from exercise 2.

// // document
// //   .querySelector("li:nth-of-type(2)")
// //   .addEventListener("click", function () {
// //     console.log("I have been clicked");
// //   });

//   let clicker = document.querySelectorAll('ul li');
  
// // clicker[1].addEventListener("click", function () {

// //     console.log(clicker[1].textContent);
// //   });
  

// // But we have many li's. Do we have to reference every li if clicked?
// // How do we refactor code from #4 so no matter what "i" we click on, we get that specific content?
// // HINT: You will probably have to iterate through your selector in some way.


// clicker.forEach(function(li) {
// li.addEventListener('click', function(){
// console.log(li.textContent)})
// })


// -----------------------------
// toggle the completed class
// grabbing all li elements within ul
  let listItem = document.querySelectorAll('ul li');

//   looping thru listItems
  listItem.forEach(function(element) {

    // for every element in 'listItem' we will listen for a click...
  element.addEventListener('click', function(){

    // grabs content of each element
    console.log(element.textContent)
    console.log(element.classList)
    // adds class of completed for each element
    element.classList.toggle('completed')
  })
})

// using ID, grab the value from input form field

let input = document.getElementById('newItem');
// add the new input to the ul as an li
// first, reference it by calling the element something like newHoliday
let newHoliday = document.getElementsByTagName('ul')[0];

input.addEventListener('keydown', (event) => {

    // if user hits enter key, show us the value from input
    if (event.key === 'Enter') {
    console.log(input.value);


// add it to the ul
newHoliday.insertAdjacentHTML('beforeend',`<li>${input.value}</li>`)


// clear out the input
input.value = "";
}
})

// add a submit button and the above actions will trigger when button is clicked

// hint: do what we did for 'enter' above, but instead just listen for click of the submit button



