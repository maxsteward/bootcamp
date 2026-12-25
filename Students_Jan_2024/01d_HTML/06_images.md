## HTML Images

[Back to Goals](./00_goals.md)

We can display images on our page using the `<img>` tag in HTML

We must provide the source of the image, which can either be an online
link or the path to the file on your computer

Add this code to your file

Does your image show up?

```html
    <img src="https://i.imgur.com/nY82UBL.jpg" />
```

- if the image from that website does not work, please experiment and try another image from another website.

**Best way to grab an image is to right click it and copy image address**

We can also modify the height and width of the image

Add this code to your file

Does your image look resized?

```html
    <img src="https://i.imgur.com/nY82UBL.jpg" width="500px" />
```



# HTML Images: Adding Visuals to Your Web Page

Images are a crucial element in web design, as they enhance the visual appeal of a web page and help convey information effectively.

In HTML, you can easily integrate images, whether they are hosted online or stored on your local computer.

## Displaying Images from the Web

### Using the `<img>` Tag

To display an image from the web, you can use the `<img>` tag with the `src` (source) attribute to specify the URL of the image. Here's an example:

```html
<img src="https://www.example.com/images/sample-image.jpg" alt="A sample image" />
```
The src attribute contains the URL of the image.
The alt attribute provides alternative text, which is important for accessibility and SEO.

Ensure that the URL is accurate and accessible to successfully display the image from the web.

### Showing Local Images
Using the ``<img>`` Tag with a Local Image
If you have images stored on your local computer, you can use the same ``<img>`` tag but provide the file path as the src attribute.


Here's an example of displaying a local image:

```html
<img src="images/local-image.jpg" alt="My local image" />
```

The src attribute contains the file path to the local image.
The alt attribute serves the same purpose of providing alternative text for accessibility and SEO.
Ensure the file path is correct, and the image file is in the specified location within your project directory.

Additional Image Attributes
Images can be further customized by using attributes such as width and height to define the dimensions of the image. Here's how you can adjust image size:

```html
<img src="image.jpg" alt="An image" width="300" height="200" />
```

The width attribute sets the width of the image in pixels.
The height attribute defines the height of the image in pixels.
Remember to maintain the aspect ratio when adjusting image dimensions to prevent distortion.

## Conclusion

Incorporating images into your HTML documents is a vital skill for web designers and developers. You've learned how to display images both from the web and your local computer, as well as how to modify their size and include essential attributes for accessibility.

Experiment with various images and practice resizing to create visually appealing web pages that captivate your audience.


