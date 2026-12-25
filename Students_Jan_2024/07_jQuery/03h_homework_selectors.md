# Homework #1 - Selectors

[Back to Goals](./00_goals.md)

## Task 1:

1. Create a parent directory called Homework1

1. You are going to need 3 files: html, js and css

1. In your html, set up your CDNs in order to access [jQuery](http://code.jquery.com/). Use the minified version.

1. In your html file, add an h1 tag with some content.

1. Add an unordered list with three list items: `tiger`, `cat`, and `dog`

1. Give a class of `feline` to the tiger and cat while using an id of `canine` for the dog list item.

When it comes to jQuery and the DOM remember that your jQuery statement can be used as a `getter` (retrieving values from the DOM) or a `setter` (set/change the values in the DOM).

## Task 2: Practice setting and getting content

1. In your `script.js` file write a function that selects the value of the h1 tag and assign to a variable.
1. Then using an alert function, display in the browser. You should an alert box pop up in your browser that says something like: "The content of my h1 tag is: (value of your content in h1 tag)."  This is how to `get` the content of an element.
1. Now `set` the content. Using the h1 tag as a selector, set your content so it reads in your html as "This is (your name) header."
1. Change the content of the the list element with id `canine` to "lion".
1. Using the class of `feline` ONLY, change the content of the second list element from `cat` to `leopard`. DO NOT add any other classes or ids, or use "li" as the selector.

## Task 3: Practice getting and setting attributes

1. Add the an image tag to your html and give it a src="path/somehwere".
1. Add a paragraph tag with content that says - "The src of my image is: " and add a span tag right after (inside the p tag ) with an id of `imageSrc`.
1. Using the `.attr()` method get the value of the src from the image tag and then display it inside the span.
1. Now use the `.attr()` and set your image with the following url: "https://s3.amazonaws.com/accsoftwarebootcamp.com/garfield-1.jpg". This should give you a Garfiled cartoon in your browser.
1. Display the new src path from above inside your span.
1. Add an input tag to your html -  Should be just `<input/>`, no type chosen
1. Using the attribute method, add a colorpicker type to your input. 
1. Now add an id to your input and use that to set the attribute. <b>NOTE:</b> You may need to comment out your previous selector from above.

## Task 4: Practice setting and getting values

1. Add another input tag, this time make it a text type - no class, or ids.
1. Add a paragraph tag under it with "I am the value from above: " and use a span with an id you can later select to display the value from the text input.
1. Use the `.val()` method to get the value from the input box after you have typed something in it. Were you able to do it? Why or why not? 
[Click for the answer](./03h1_homework_explanations.md)
1. Use the `.val()` method and set the new value of the input to 'horse'.
1. If you want, see if you can get this new value to display in your browser.

## Task 5: Grab values from a select with options using dev tools

Create a dropdown list that has three selections: 
  <ul>
    <li>hot</li>
    <li>hotter</li>
    <li>hottest</li>
  </ul>

Inside your console (dev tools) write a jQuery command that grabs what the user has selected. 
[Click for the answer](./03h1_homework_explanations.md)

<hr>
