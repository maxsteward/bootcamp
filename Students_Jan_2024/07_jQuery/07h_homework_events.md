# Homework #4 - Events

[Back to Goals](./00_goals.md)


Take a look here for documentation on jQuery and events: [jQuery events](http://api.jquery.com/category/events/)

#### Task 1: Start your homework

1. Create a parent directory called Homework2
1. You are going to need 3 files: html, js and css
1. In your html, set up your CDNs in order to access jQuery (http://code.jquery.com/)
1. In your html file, add an h1 tag with some content.
1. Add an image of your choice.
1. Add an ordered list with content - 'My Favorite Colors' and add three list items with your favorite colors as content.

#### Task 2: Using `click()` to trigger events.

When using events, think of your function as having four parts - selector, event listener, callback function, and code to run. Nearly every event we want to listen for will have a similar set up:

    $("selector").eventlistener(function cb(){
        // code to run
    })

1. Add a click event to your image that runs an alert stating "You have clicked the image"

1. Add a click event to your your list item so it will run a different alert saying - "You have clicked on a list element."

1. Comment out the code for the previous list click event.

1. <span id="task2-4"></span> Add a click event to a list element that causes it to fade out. Any issues? 
<a href="#task2-4_explain">Click for answer</a>

1. Reconfigure your click function so it focuses on one specific list element using `this`.

1. <span id="task2_2-6"></span> Refresh your page. Using a click event, grab the color from any of the list element and display in an alert. When you click on the list element, whatever the content is will be displayed inside of an alert. <a href="#task2_2-6_explain"> -> HINT</a>
 
#### Task 3: Using `click()` to trigger events and understanding propagation.

1. Add a div tag, and inside of there add a paragraph tag, and then add a span tag inside of the there. Add some content so you can differentiate between them, something like:

        <div>I am the div
            <p> I am the paragraph
                <span>I am the span</span>
            </p>
        </div>

1. Add some CSS styling where the div, paragraph, and span all have different colors; so you can see where the boundaries of each element are.

1. Add a click event to the span tag that uses the `.remove()` method.

1. Add a click event to the paragraph tag that uses the `.remove()` method.

1. Click ONLY on the span. What happens?

1. Add a click event to the div tag that uses the `.remove()` method.

1. Click ONLY on the span. What happens?

1. [Click HERE](https://stackoverflow.com/questions/5963669/whats-the-difference-between-event-stoppropagation-and-event-preventdefault) for more information on propagation.

1. And watch this [YouTube](https://www.youtube.com/watch?v=n860RDXURGg) video. They use plain JavaScript, but the same concepts are used with jQuery.

1. Re-write your span click event so ONLY the span is removed. DO NOT comment out or remove the div or paragraph code.

1. How do you fix? [Possible solution](https://www.w3schools.com/jquery/event_stoppropagation.asp)


#### Task 4: event object and keypress method

Now that you know EVERY event as an `event` object associated with it, you can use other values of the `event` object to further control what is happening in the DOM.

1. Add a text input to your HTML and give it an id of `keyDemo`

1. Add a `keypress()` event to the input that displays an alert stating - "You have pressed a key in the input box"

1. What did you notice? Kind of annoying?

1. Replace the alert function with a console function and see if you can get the `event` object to display.

1. Look for a key called `which`. It will be followed by `(...)`

1. Click on the three dots - You should get a number.
   
1. What does the number mean? - [Click to find see an ASCII Table](https://theasciicode.com.ar/ascii-printable-characters/lowercase-letter-d-minuscule-ascii-code-100.html )
   
1. Find the number from the `which` key and see if you can match it to the ASCII chart? 
<span id="task2_4-9"></span>

1. You can actually use these numbers and control what happens with your jquery functions. Rewrite your input keypress so the alert box ONLY shows when the enter key is typed. -> <a href="#task2_4-9_explain">HINT</a>

#### Task 5: Miscellaneous Handlers

`.append()` inserts the specified content as the last child of each element in the jQuery collection

1. Using `.append()`, add a fourth favorite color to the END of your ordered list from above Homework 2, Task 1 - #6.

`.prepend()` inserts the specified content as the FIRST child of each element in the jQuery collection

1. Using `.prepend()`, add a new #1 favorite color to the beginning of your ordered list from above Homework 2, Task 1 - #6.


#### Task 6: Putting it all together.  <span id="Homework2-6_3"></span>

1. Add another image to your HTML

1. Write a jQuery command that makes the image fade out in 5 seconds after a user clicks on it. 
After the image is completely faded out, an alert box pops up that says “The image is now gone.”

1. If you do this correctly, you should be able to click on each image and they will have their own fade out. The images should NOT fade out at the same time. Need a <a href="#Homework2-6_3_explain">HINT</a>

<hr>

## Explanations

### Task 6.3  <span id="Homework2-6_3_explain"></span>

    $(SOMETHING).SOMETHING(function(){
      $(SOMETHING).fadeOut(SOMETHING, function(){
          SOMETHING(SOMETHING);
      });
    });

<a href="#Homework2-6_3">Click to return</a>

