// // console.log("linked ok");

// // using getElementByID, print the element that contains "Caramelized Apple Pound Cake"

// let list = document.getElementsByTagName('li');
// console.log('list is:', list)

// let cinnamon = document.getElementsByClassName('breakfast');
// console.log('cinnamon is:', cinnamon[0])

// let apple = document.querySelector('#fruit');
// console.log('apple is:', apple)

// let fruit = document.getElementById('fruit');
// console.log(fruit)

// // using querySelectorAll(); print out all the h1 tags

// let dessert = document.querySelectorAll('h1')
// // console.log('dessert is:', dessert)

// dessert.forEach((element) => {
//     console.log(element.outerHTML) // alt: element.outerText
// } )

// // change font color to green for caramelized apple pound cake by adding .style.color
// document.getElementById('fruit').style.color = 'green';
// // add border
// document.getElementById('fruit').style.border = '1px solid orange'
// document.getElementById('fruit').style.fontSize = '20px'

// // using textContent, select first li and replace it with "sold out!"

// document.querySelector('li').textContent = 'Sold out!!!'

// change the href to amazon.com by selecting it and setting the attribute
document.querySelector("a").setAttribute("href", "https://www.amazon.com/");
// change the costco link to say shop at amazon
document.querySelector("a").textContent = "Shop at Amazon";

// <!-- when someone clicks on the button, pop-up alert that says Howdy -->
// <!-- select the element (get) then listen and do the alert thing (set) -->
document.querySelector("button").addEventListener("click", function () {
  alert("Howdy");
});

// change Apple Cider Doughnut to say Cheesecake bites when you hover over it

let originalText = document.querySelector("h1").textContent;
let newText = "Cheesecake Bites";

document.querySelector("h1").addEventListener("mouseover", function () {
  document.querySelector("h1").textContent = newText;
});

document.querySelector("h1").addEventListener("mouseout", function () {
  this.textContent = originalText;
});

