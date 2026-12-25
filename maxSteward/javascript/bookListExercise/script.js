// get elementByID to change text of header to say 'my updated book list'

document.getElementById("header").textContent = "my updated book list";

// user getElementsByClassName to change background color of available and unavailable section (2 different colors)

let available = document.getElementsByClassName("available");
let unavailable = document.getElementsByClassName("unavailable");

// have to specify zero because getElementsByClassName is plural and we need to tell it which index of he specified class to apply style to

available[0].style.backgroundColor = "tomato";
unavailable[0].style.backgroundColor = "lightGreen";

// use getElementsByTagName to change font style of th ebook titles to be bold

// target the span, loop thru all spans, apply bold style

let titleSpanTags = document.getElementsByTagName("span");

// loop through all the spans by essentially treating it like an array

// change it to an array using array.from

// instead of using a 'for each' like titleSpanTags.forEach(elements => {
// ....

Array.from(titleSpanTags).forEach((elements) =>
  // apply bold style
  {
    elements.style.fontWeight = "bold";
  }
);
