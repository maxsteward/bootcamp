$(document).ready(() => {
  console.log("jquery is working");

  // grab images and save as an array
  let imageData = [
    { src: "./images/bear.jpg", caption: "Beary good bubble tea" },
    { src: "./images/unicorn.jpg", caption: "Beary good bubble tea" },
    { src: "./images/koala.jpg", caption: "Beary good bubble tea" },
  ];

  imageData.forEach((image, index) => {
    // grab the element and set it a new <img>
    let thumbnail = $("<img>")
      .attr("src", image.src)
      .attr("alt", "Thumbnail " + (index + 1));

    thumbnail.on("click", function () {
      $("#mainImage").attr("src", image.src)
    })

    $(".thumbnails").append(thumbnail);
  })
})
