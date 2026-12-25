// cRud - read
// read the items from our API running on localhost:3000
// document.ready runs when the browser loads initially

let bucketlistAPIUrl = {
  author: "pmehta@austincc.edu",
  doc: "this is the address for the api for bucket list app",
  url: "http://localhost:3000/bucket",
};

$(document).ready(function () {
  fetch(bucketlistAPIUrl.url)
    .then((response) => {
      return response.json();
    })
    .then((dataArray) => {
      // empty out the ul
      $("ul").empty();
      // go through the array and make li's out of it
      dataArray.forEach((itemObj) => {
        let completedString = itemObj.is_complete ? 'class="completed"' : "";

        $("ul").append(
          `<li ${completedString} data-id="${itemObj.item_id}">
              ${itemObj.description}
              <span>
                <i class="fa-regular fa-trash-can"></i>
              </span>
            </li>`
        );
      });
    })
    .catch((err) => {
      console.log(err);
    });
});

// Ensure the API call is working correctly and returning the expected data structure
// Make sure the itemObj contains item_id, description, and is_complete

// crUd - UPDATE
// select all "ul"'s on the page
// add an click listener to it
// set this ======== li that was clicked
// if all that happens run the callback function
// callback function toggles the "completed" class
$("ul").on("click", "li", function () {
  // get the id for the item clicked
  let id = $(this).data("id");
  // make a http PUT request
  fetch(`${bucketlistAPIUrl.url}/${id}`, { method: "PUT" })
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      $(this).toggleClass("completed");
    })
    .catch((err) => {
      console.log(err);
    });
});

// cruD - DELETE
$("ul").on("click", "span", function (event) {
  event.stopPropagation();
  let self = this;
  // get the id of the clicked item
  let clickedItemId = $(self).parent().data("id");

  fetch(`${bucketlistAPIUrl.url}/${clickedItemId}`, { method: "DELETE" })
    .then(function () {
      $(self).parent().remove();
    })
    .catch((err) => console.log(err));
});

// Crud - CREATE
// create if the user types "Enter"
$("input").keypress((event) => {
  console.log("I ran");
  if (event.key === "Enter") {
    // if the keypress is "Enter" (i.e. 13)
    // only then create something
    // else ignore
    let userInput = $(event.target).val().trim().substring(0, 30);
    // inform the backend api
    fetch(bucketlistAPIUrl.url, {
      method: "POST",
      body: JSON.stringify({ description: userInput }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((newItem) => {
        // completed string
        let completedString = newItem.isComplete ? 'class="completed"' : "";
        // append a new li
        $("ul").append(
          `<li data-id="${newItem.id}" ${completedString}>
              ${userInput}
              <span> <i class="fa-regular fa-trash-can"></i> </span>
          </li>`
        );
        // empty out the input
        $(event.target).val("");
      })
      .catch((err) => console.log(err));
  }
});
