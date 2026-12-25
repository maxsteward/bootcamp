$(document).ready( () => {
  console.log("js is linked and jquery is working");
});

// ".last" selector to change text of last h1
$("h1").last().text("I am the last HEADER.");

// ".eq" selector to change text of 2nd h1
$("h1").eq(1).text("I am the 2nd HEADER.");

// get
let result = $("h1").eq(1).text();
console.log(result);

// add code to script.js that uses setTimeout() to change the content of the 2nd h1 to the following after 5 seconds:

// I am the dog!

const timer = function () {
  $("h1").eq(1).text("I am the dog!")
}

setTimeout(timer, 5000);

// syntax for styling:
// $(selector).css(property, value)

$('h1').css('color','red');


//change content of 2nd header to say "second header now changed." make
// it green with all caps

let styling = {
color: 'green', 
textTransform: 'uppercase'
}

let newContent = 'second header now changed'

$('h1').eq(1).text('newContent').css(styling)

// format for an image
// $('myImage').attr('src','doggyHorse.jpg');

// change image after certain time

const changeImage = function () {
    $('myImage').attr('src','https://images.inc.com/uploaded_files/image/1920x1080/getty_591877956_200013472000928038_315541.jpg')
  }
  
  setTimeout(changeImage, 10000);