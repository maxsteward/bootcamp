# CSS Homework

[Back to Goals](./00_goals.md)

Create your HTML template, with a CSS external file and run them through live/five server. You will be using the same files for all of these exercises. Refer to w3schools if you don't recall how to do something.

1. Add a `div` to it with text that says "I am a big div now!".
 
1. Add a `<style>` tag to the web page within the `<head>` section. Inside the `<style>` tag, add CSS rules to all `div` elements to style the text color (say #999) and background color of `#ff0`.

1. In live/five server check what these look like. Set these up so you can view your code and the browser at the same time.

1. On the `div` element, add an inline style to give it a background color of orange. Give it a margin of `40px`. Does it render?

1. Add a `<p>` and a `<h1>` tags with some text within them.

1. In the external CSS file, add some rules to style the background and text color of each of the h1, div and p tags (by using `h1, div, p` selector), and use different colors than you used above. Set the font size to `1em;` and padding to `2em;`.
   
1. Create a rule in the `styles.css` to just target the `div` and give it font size of 3em, and padding of `1em`.
   
1. Observe these properties as they are applied, as you add the above rules. Which ones get expressed on the browser (i.e. rendered)? Which settings "win"?

1. Check these in the chrome devtools. Open devtools, go to "Elements" tab. Open up "Styles" in the bottom drawer in Devtools. Now check the "Computed". Can you see which rules get rendered (or win out)?

1.  Add a class to the `<div>` element from the above and use the external CSS file to style the class with a border of `5px`, solid with color of green.

1. Duplicate the div with inner text that says "I am the second big div". Does it get the same styling? 

1. Give the 2nd div an id of "second" and give it a border that is solid with a color of red. Also give it a margin of 10%. Which one wins - id or class? Check these properties in devtools in Styles and in Computed tabs.

## Lessons Learned

These exercises should give you some practice with using style tags, inline styles, and external style sheets to style HTML elements. You got to use various colors. You also got to use padding, font size, ids and classes. You should have learnt which ones are more powerful in the expression of the rules.

For example as you used the same rules in the 3 locations, you also learned that the order of precedence for CSS rules is:

1. Inline styles (most powerful)
2. Style tags
3. External style sheets
4. Browser defaults (least powerful)

Now think about the following questions and write them down in your notes:

1. What is different about HTML and CSS?
2. What is the utility of providing CSS in 3 places?
3. What is the utility of providing margin and padding?
4. How is color specified in CSS? How many different shades can be applied in CSS?
5. What is the usefulness of using id's and class'es in CSS?
6. What is the usefulness of specifying font sizes, margin and padding in terms of pixels, em's and percentages. What does it mean if you said `div { margin: 10%;}`. It is 10% as compared to what?