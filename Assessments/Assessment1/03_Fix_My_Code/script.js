// # ACC Software Bootcamp - Midterm Assesment

// ## INSTRUCTIONS:

// This is a complete code of the Form validation exercise that was done in class.
// Since it is not your code, it is done a bit differently. However it doesn't
// work as expected.

// 1. Please test it and fix it so it works as expected (50% of the grade).
// 1. Please add comments in it for provided code as well as your corrections, so that the logic is understandable (50% of the grade).

// ### Project Description

// In this project we shall create a Contact Us web form with the following information:

// - Full Name
// - Email
// - Phone number
// - Message box, and a
// - Submit button

// #### Requirements

// 1. Each input should have appropriate placeholder text.
// 1. Each input has validation as per defined rules. You may use JavaScript or jQuery to implement these validation rules. YOu may use Regular Expressions to validate these fileds. The rules are as follows:
//     1. Full Name: Required, minimum 5 characters and 2 words
//     1. Email: Required, valid email address
//     1. Phone number: Required, valid phone number
//     1. Message: Required, minimum 10 characters
// 1. If any rule is not met, the form should not allow for data to be submitted.
// 1. If all rules are met, then the form accepts a submit and shows a message that it received the data. Then it clears itself out after 3 seconds.

// Bonus Requirement:

// 1. The should allow submit / not submit based on the state of the form, even if the user has entered data using the autofill feature of the browser.

// ## Happy debugging!!

// ---
// ---


// I noticed a few "" inside each field's first function parameter parenthesis, which seemed to be causing the unnecessary clearning of the fields upon 'blur', no matter the validity. Removed those.

$(document).ready(function () {
  $("#name").on("blur", function () {
    var name = $("#name").val();
    if (name.split(" ").length < 2 || name.length < 5) {
      $("#name_error").text(
        "Name must be at least 5 characters long and must have 2 words."
      );
    } else {
      $("#name_error").text("");
    }
  });

  $("#email").on("blur", function () {
    var email = $("#email").val();

    // found an alternative RegEx here, but original works fine: https://gist.github.com/cgkio/7268045
    var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    // uncommented the following if since emails could be shorter han 6 characters, and checking for an @ symbol isn't necessary as long as the regex is there.
    // if (email.indexOf("@") == -1 || email.length < 6) {
    // }

    // added a ! to state that if input does NOT meet requirements, throw err
    if (!emailRegex.test(email)) {
      $("#email_error").text("Please enter a valid email address.");
    } else {
      $("#email_error").text("");
    }
  });

  $("#phone").on("blur", function () {
    // replaced the redundant "#phone" with 'this' just to clean things up
    var phone = $("#phone").val();
    // var phoneRegex1 = /^\(\d{3}\)\s*\d{3}-?\d{4}$/; <---- old, just in case

    // the below regex seems to be working without the need for two separate expressions!! courtesy of tweaking this to not allow for extra characters: https://stackoverflow.com/questions/15023553/regex-to-validate-phone-number-fails

    var phoneRegex1 =
      /^((\+91)?-?[0\+\(]*\d{3}[-\s\)]*\.?\d{3}[-\s]*\.?[0-9]{4})$/;
    // var phoneRegex2 = /^\d{10}$/;  <---- old, just in case
    if (!phoneRegex1.test(phone)) {
      // || !phoneRegex2.test(phone)) <---- old, just in case
      $("#phone_error").text("Please enter a valid phone number.");
    } else {
      $("#phone_error").text("");
    }
  });

  $("#message").on("blur", function () {
    var message = $("#message").val();
    if (message.length < 10) {
      $("#message_error").text("Message must be at least 10 characters long.");
    } else {
      $("#message_error").text("");
    }
  });

  $("#myForm").on("submit", function (e) {
    e.preventDefault();
    // if there are no errors
    if (
      $("#name_error").text() == "" &&
      $("#email_error").text() == "" &&
      $("#phone_error").text() == "" &&
      $("#message_error").text() == ""
    ) {
      // display a success message
      $("#success_message")
        .css("color", "green")
        .text("Your message has been sent!");
      // clear the form
      setTimeout(function () {
        $("#myForm").trigger("reset");
      }, 3000);
    } else {
      return false;
    }
  });
});
