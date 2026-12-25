// $("ul").on("click", "li", function () {});

// let id = $(this).data("id");

// fetch(`http://localhost:3000/bucket/${id}`, { method: "PUT" })
//   .then((res) => {
//     return res.json();
//   })
//   .then((data) => {
//     $(this).toggleClass("completed");

//     console.log("the data in the PUT coming back from api is : ", data);
//   })
//   .catch((err) => {
//     console.error(err);
//   });

// console.log("this is a test");

// $("ul").on("click", "span", function () {
//   $(this).parent().remove();
// });

// // if user hits enter, it auto-clears it to prevent empty entry
// $("input").keypress(function () {
//   if (event.which === 13 && $(this).val()) {
//     let listItem = $(this).val().substring(0, 30);
//     $("ul").append(
//       `<li>
//                 ${listItem}
//                     <span><i class='fa fa-trash-alt'></i></span>
//             </li>`
//     );
//     $(this).val("");
//   }
// });

// // user can only type alphabetical characters, or digits from 0-9

// cRud - read
// read the items from our API running on localhost:3000
// document.ready runs when the browser loads initially
$(document).ready(function () {
  fetch("http://localhost:3000/bucket")
    .then((response) => {
      return response.json();
    })
    .then((dataArray) => {
      // empty out the ul
      $("ul").empty();
      // go through the array and make li's out of it
      dataArray.forEach((itemObj) => {
        let completedString = itemObj.isComplete ? 'class="completed"' : "";

        $("ul").append(
          `
        <li ${completedString} data-id="${itemObj.id}">
           ${itemObj.description}
           <span>
           <i class="fa-solid fa-delete-left"></i>
        </li>
        `
        );
      });
    })
    .catch((err) => {
      console.log(err);
    });
});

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
  fetch(`http://localhost:3000/bucket/${id}`, { method: "PUT" })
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
$("ul").on("click", "span", function () {
  $(this).parent().remove();
});

// Crud - CREATE
// create if the user types "Enter"
$("input").keypress((event) => {
  if (event.key === "Enter") {
    // if the keypress is "Enter" (i.e. 13)
    // only then create something
    // else ignore
    let userInput = $(event.target).val().trim().substring(0, 30);
    // inform te backend api
    fetch("http://localhost:3000/bucket", {
      method: "POST",
      body: JSON.stringify({ description: userInput }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((newItem) => {
        let completedString = newItem.isComplete ? 'class="completed"' : "";
        // append a new li
        $("ul").append(
          `<li data-id="${newItem.id}" ${completedString}>
            ${userInput}
            <span>
                <i class="fa-regular fa-trash-can"></i>
            </span>
            </li>`
        );
      });

    // append a new li
    $("ul").append(
      `<li>
                ${userInput}
                <span>
                    <i class="fa-regular fa-trash-can"></i>
                </span>
            </li>`
    );
    // empty out the input
    $(event.target).val("");
  }
});
