## DevTools - Chrome Inspector

[Back to Goals](./00_goals.md)

Most browsers have a great set of tools that are very useful for a web developer, called **DevTools**. Let's get to know them.

In Chrome browser, go to **https://nytimes.com**. Anywhere on the page, right click with your mouse and select "Inspect". Alternatively, you can press Ctrl+Shift+I (Windows, Linux) or Cmd+Option+I (Mac) to open DevTools. 

You should see the following:

<img src="./assets/cssIntro/css3.png" width="30%" style="border: 1px solid black">

Notice how we are able to access the HTML of the site. As we hover over the HTML, it highlights that on the page. This is helpful to visualize which HTML code creates rendered elements and images on the visible browser. This is necessary for understanding the structure of the html and styling of the page.

<img src="./assets/devtools1.gif" width="90%" style="border: 1px solid black">

Notice the CSS tab on the right side. We can inspect the CSS of the page as well. We can even change the CSS and it immediately affects the rendered page. We can manipulate the colors by clicking on the color picker. Experiment with it.

<img src="./assets/devtools_colorpallette1.gif" width="90%" style="border: 1px solid black">

There are multiple features, but some main one we will use most often are:

1. Viewing HTML: We can view html markup by clicking on the "Elements" tab.
2. Locating HTML code after selecting specific elements. We can view the html markup by using the selection tool.
3. View CSS available, by clicking on the right side panel within the elements tab. It may be below the html elements shown.
4. View CSS applied to the page, after computing the cascading rules by clicking on the "Computed" tab. 
5. View messages from the browser in the "Console". This can be done at the top in the "Console Tab" or by clicking "Esc" key to toggle the bottom panel.

<img src="./assets/devtools_console1.gif" width="90%" style="border: 1px solid black">

Play around on the devtools, as it is going to become vital to our ability to understand and code our CSS.


## Additional Resources

Here are some learning materials for Chrome DevTools:

1. [Chrome DevTools Overview](https://developer.chrome.com/docs/devtools/)
2. [DevTools Tips and Tricks](https://developer.chrome.com/docs/devtools/tips-and-tricks/)
3. [Inspecting the DOM and Styles](https://developer.chrome.com/docs/devtools/dom/)
4. [Debugging JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
5. [Analyzing Network Performance](https://developer.chrome.com/docs/devtools/network/)
6. [Auditing Web Performance](https://developer.chrome.com/docs/devtools/evaluate-performance/)
7. [Chrome DevTools YouTube Channel](https://www.youtube.com/c/ChromeDevTools)

These resources provide a comprehensive introduction to Chrome DevTools and cover a wide range of topics, from basic debugging to advanced performance analysis.
