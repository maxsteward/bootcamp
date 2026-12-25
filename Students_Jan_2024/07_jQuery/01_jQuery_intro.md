[Back to Goals](./00_goals.md)

# jQuery - Introduction

## What is it?

JQuery is a JavaScript library that will help us with Document Object Model (DOM) manipulation.

- jQuery is a fast, compact, and feature-rich JavaScript based library. 
- It makes things like the following much easier:
  - HTML document traversal and manipulation, 
  - event handling, 
  - animation, and 
  - Ajax 
  - working with multiple types and versions of browsers.
  - versatile and extensible

  https://jquery.com/

## Why use it?

Here are a lot of reasons why we might want to use jQuery, some of which are

1. Selecting an element (in order to change it).
1. Making HTTP calls to get data and adding content (e.g. getting weather data from weather API, parsing it and displaying it).
1. Hiding and showing content (e.g. accordion displays).
1. Modifying a tag's attributes (e.g. changing picture by updating the src attribute of image tag) or changing it's class.
1. Adding event handler function(s) to elements one at a time, or as a collection.
1. Determining the value typed by user within HTML forms 
1. Making the browser react to different user interactions (e.g. clicking or hovering on an element).
1. Animating changes (e.g. an animation of a change to improve usability), etc.

## Some of the benefits of using jQuery

1. Cross-browser support.  jQuery is designed to work with all modern browsers.
1. Lightweight.  Currently a minified jQuery.js file is only 85kb !!
1. Has a wide range of plug-ins for additional functionality.
	- Take a look at Turn.js → http://www.turnjs.com/
	- Parallax.js → https://pixelcog.github.io/parallax.js/
	- Muuri → https://muuri.dev/

## The Document Object Model (DOM)

Before jumping into jQuery, we need to understand the DOM. It is fundamental for web programming. We will revisit this in class in relation to jQuery at an introductory level.  For a more detailed look at how a DOM is represented in memory and rendered on the browser, review this online tutorial by Microsoft.

[Understanding the Document Object Model](https://learn.microsoft.com/en-us/shows/javascript-fundamentals-development-for-absolute-beginners/understanding-document-object-model-13)


## Installing jQuery

We can access jQuery in a couple of ways.

1. Download the jQuery file and link to it locally.
	- https://jquery.com/download/

1. Use a Content Delivery Network (CDN) to create a script link to the jQuery file, from the HTML file.
  - https://code.jquery.com/

Downloads may be needed, if a particular user may not have access to the internet. For example, some secure sites may lack access and may need a locally downloaded copy.  

However, for our purposes in this bootcamp we are going to use the CDN. 
Choose the latest version, using the minified link:

## jQuery Exercise

1. Create a folder called jQueryDemo.
1. Create a basic HTML page with a boilerplate.
1. Add the CDN script to the bottom of the `<body>` tag.
1. Create a basic javascript file.
1. Make sure your js file is linked to HTML.

How can you tell your script file is linked correctly and jquery is working?

We can run a basic function:

```js
$(document).ready(() =>
 	alert("I am working!")
);
```

Type this into your `script.js` file and try it out. 

## Document Ready vs Window.onload

We could also use a window onload function that runs when HTML loads instead of focusing on the document. What is the difference?

- `$(document).ready()` runs as soon as the HTML has been loaded BUT does not wait for the resources. Examples of resources are images, videos, etc.

- `window.onload` runs after HTML has been loaded AND ALL resources have also been loaded.

For example,

```js
window.onload = function() {
  alert("Page is fully loaded including images, CSS files, etc.");
};
```

For what we are doing `ready()` will work but it is important to keep in mind what you are trying to run and when. You may have to switch to `onload()` at some point.


---
---