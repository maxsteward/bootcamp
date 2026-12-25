[Back to goals](./00_goals.md)

# JavaScript - Intro

Over the next few weeks, we embark on a journey to explore one of the core subjects of this Bootcamp: JavaScript.

In our increasingly web-centric world, JavaScript has gained paramount significance. It serves as the language of choice for web browsers and is finding application in server-side development through technologies like Node.js.

While other languages may be employed in the backend of applications, JavaScript remains indispensable for the frontend. Moreover, JavaScript's influence is expanding into domains such as AI, data analysis, and virtual reality.

JavaScript stands as a widely acclaimed and versatile procedural programming language. To embark on this journey, we must commence with the foundational elements.

Once you have grasped the fundamentals, we encourage you to explore `Code Wars` in the Recommended Resources. It's an excellent platform to hone your JavaScript skills and enhance your knowledge.

Remember, coding (using **Code Wars**) and committing to Git should be a part of your daily routine!

<br>

##  Brief History of JavaScript
<img  src="./assets/intro/intro1.png"  width="40%">

JavaScript was
- invented in 1995 by an engineer named `Brendan Eich`
- Eich was working at Netscape at the time
- It took him 10 days to create JavaScript

**_InfoWorld_** - "What was your main goal in developing JavaScript?"

**_Eich_** - "The idea was to make something that Web designers, people who may or may not have much programming training, could use to add a little bit of animation or a little bit of smarts to their Web forms and their Web pages."

Take look at this article and see for yourself why you should learn JavaScript:
- https://www.northeastern.edu/graduate/blog/most-popular-programming-languages/

  On the front end, we can:
  - Make pop up boxes
  - Do form validation
  - Do animations
  - Create image galleries
  - ...And much more

**QUESTION:**
Is JavaScript the same thing as Java? If so, what is their connection?
**LONG ANSWER: NO!!!**

**InfoWorld** - "As I understand it, JavaScript started out as Mocha, then became LiveScript and then became JavaScript when Netscape and Sun got together. But it actually has nothing to do with Java or not much to do with it, correct?"

**Eich** - "That's right. It was all within six months from May till December (1995) that it was Mocha and then LiveScript. And then in early December, Netscape and Sun did a license agreement and it became JavaScript. And the idea was to make it a complementary scripting language to go with Java, with the compiled language."

##  JS Practice Environment

Let's get our dev environment setup as follows:
1. Create a HTML boilerplate within the `index.html` file.
1. Now source and load the `script.js` file into the index.html you created.

 See example below:

After you are done, your HTML file should look like

```html
<!DOCTYPE html>
<html  lang="en">
  <head>
	<meta  charset="UTF-8">
	<title>JS Practice</title>
  </head>
  <body>
	<script  src="script.js"></script> <!-- Look here -->
  </body>
</html>
```

Now we need to run this file so it renders (shows up) on the Chrome browser:

1. With your mouse, right click on the `index.html` file and open it with Live/Five Server. That should open this page, which is empty on the browser. Now you have it running.

## Browser Console or Devtools Console or just Console:

1. In Chrome open the console to the side, this is how we will  view the output of our code for now. Right click anywhere on a web page or a starting tab, and click on `"Inspect"`. Or you may press `Ctrl-Shift-J` on Win/Linux or `Command-Option-J` on a Mac. The console looks like ...

    <img  src="./assets/intro/intro2.png"  width="80%">

For the next section please write in the `script.js`` file we created above.

---
---