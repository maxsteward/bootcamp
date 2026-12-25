## Div's, Id's and Classes

[Back to Goals](./00_goals.md)

### Id's

We need a way to target our elements better. We need a way to target a single element, or a group of elements, or a combination of those.

Here's an example. What if I need to make 2 paragraphs with text of different colors? I could start by putting them into divs. What are div's?  - `<div>` tags are like containers that we can use to contain our elements. `div` stands for division.


```html
<div>
   <p>I would like burger with fries.</p>
</div>
<div>
   <p>I also would like extra onions.</p>
</div>
```

I want to target these 2 div's individually. How can I do that? Now, let's give each `<div>` an id. The id attribute is kind of like a name tag.

```html
<div id="burger">
   <p>I would like burger with fries.</p>
</div>
<div id="onions">
   <p>I also would like extra onions.</p>
</div>
```

Note: Only one unique id (name tag) should exist per html document. If additional id tags are added using the same value in id="value", then the following id tags are not selected. They are ignored.

Now I could add this code to my `style.css` file:

```css
#burger {
   color: orange;
}

#onions {
   color: green;
}
```

If you are following along, refresh your browser and take a look at the changes.

### Classes

Classes work the same as Id's, but you can use classes on multiple elements. These are used to define groups of differing types of HTML elements. For example,


```html
<div class="strawberry">
   <p>Would you like a strawberry cheesecake?</p>
</div>
<div class="strawberry">
   <p>How about a strawberry smoothie?</p>
</div>

<div class="blueberry">
   <p>Oh, you'd prefer blueberry?</p>
</div>
<p class="blueberry">Blueberry smoothie it is.</p>
```

In `style.css` file add the below code: 

```css
   .strawberry {
      background: pink;
   }

   .blueberry {
      background: lightblue;
   }
```

Please note that in the case of class="blueberry", we applied to both a `div` and a `p` element.

If you are following along, refresh your browser and take a look at the changes. What have you learnt? Make some notes in your notebook to aid your memory.

<img src="assets/css10.png" width="80%" alt="use of classes">