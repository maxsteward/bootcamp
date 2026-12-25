## Web Accessibility and the Importance of WCAG Standards

[Back to Goals](./00_goals.md)

In today's digital age, the web is an integral part of our lives. It's a place for information, communication, and services. However, for many, accessing the web is not as straightforward as it seems. This is where web accessibility comes into play. In this lecture, we'll explore the significance of web accessibility and the key role played by the Web Content Accessibility Guidelines (WCAG) standards.

## Understanding Web Accessibility

**Web accessibility** is the practice of making websites and web applications usable by people with disabilities. It's about ensuring that everyone, regardless of their abilities, can perceive, understand, navigate, and interact with web content effectively. This includes individuals with visual, auditory, motor, and cognitive impairments.

## The Role of Headers

Headers are more than just stylistic elements; they are the structural backbone of web content. Properly structuring your headers using HTML tags like `<h1>`, `<h2>`, and so on is crucial. Each header should serve as a clear indication of the content's hierarchy.

-   `<h1>`: Use it for your main topic or title.
-   `<h2>`: Use it for your next important topic.
-   And so on...

Correct header usage not only improves content organization but also ensures that screen reader users can understand the content's structure and importance.

## Making Images Accessible

Images play a significant role in web content, but for individuals who are visually impaired, images alone are not informative. The `alt` attribute comes to the rescue. It's a text description of the image's content.


```<img src="https://pathway/to/kittyImages.com" alt="Kitten playing piano" />```

The `alt` attribute is vital for two main reasons:

1.  It provides a textual description for situations where the image can't be displayed or loaded.
2.  It offers a description of the image for users who rely on screen readers.

## ARIA Labels

**ARIA (Accessible Rich Internet Applications)** is a set of attributes that enhance the accessibility of dynamic web content and applications. It's particularly useful for adding accessibility to complex user interface elements, like sliders, accordions, and custom widgets.

You can use `aria-label` and `aria-labelledby` attributes to provide accessible labels for elements that may not have visible text or need additional description.

```
<img src="https:/pathway/to/kittyImages.com" aria-labelledby="kitten-label" />

<p id="kitten-label">
  This is a gray kitten sitting at a red piano, playing Mozart.
</p>
``` 

In this example, the `aria-labelledby` attribute references an element with the `id` of `kitten-label`. Screen readers will read out the text from the referenced element.

## The Web Content Accessibility Guidelines (WCAG)

The **WCAG** standards are the cornerstone of web accessibility. They provide detailed guidelines and success criteria for making web content more accessible. There are three levels of conformance: A, AA, and AAA, with AA being the most commonly targeted level.

You can find patterns of common coding practices here as well. 

For more information on the WCAG standards, visit [WCAG 2.1](https://www.w3.org/TR/WCAG21/).

## Organizing Sections

To enhance screen reader accessibility, it's essential to structure your web page using specific HTML elements. For instance, consider this structure:

```
<html>
   <header>
      <h1>Header</h1>
   </header>
   <nav>
      <!-- Main navigation in here -->
   </nav>
   <main>
      <!-- Page's main content -->
      <article>
         <h2>Article heading</h2>
         <!-- Article content in here -->
      </article>
      <aside>
         <h2>Related</h2>
         <!-- Aside content in here -->
      </aside>
   </main>
   <footer>
      <!-- Footer content in here -->
   </footer>
</html>
```

This structured approach not only aids screen readers but also improves overall page structure. Also as a developer its easier to find the content that needs to be edited without having to dig through what we call "div soup"

## In Conclusion

Web accessibility is not just about compliance; it's about creating a more inclusive digital world. By following accessibility best practices, you contribute to a web that is welcoming and usable by all.

## Additional Resources

-   [Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)
-   [W3C Web Accessibility Tutorials](https://www.w3.org/WAI/tutorials/)
-   [The A11Y Project](https://a11yproject.com/)