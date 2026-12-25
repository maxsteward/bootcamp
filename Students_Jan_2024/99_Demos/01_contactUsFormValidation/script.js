$(document).ready(function () {
  // name validation
  // fires when the user leaves the input (blur)
  $("#name").on("blur", function () {
      // get the content of the name input
      var name = $("#name").val();
      // perform validation
      if (name.split(" ").length < 2 || name.length < 5) {
          // fail
          $("#name_error").text("Name must be at least 5 characters long and must have 2 words.");
      } else {
          // success
          $("#name_error").text("");
      }
  });

  $("#email").on("blur", function () {
      var email = $("#email").val();
      var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      // if (email.indexOf("@") == -1 || email.length < 6) {
      if(!emailRegex.test(email)) {  
         $("#email_error").text("Please enter a valid email address.");
      } else {
          $("#email_error").text("");
      }
  });

  $("#phone").on("blur", function () {
      var phone = $("#phone").val();
      var phoneRegex = /^(\()?\d{3}(\))?(-|\s)?\d{3}(-|\s)\d{4}$/;
      var phoneRegex2 = /^\d{10}$/;
      if (!phoneRegex.test(phone) && !phoneRegex2.test(phone)) {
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
      // prevents the default behavior of the element (form)
      // i.e. it submits when it hears a submit event
      e.preventDefault();  // i got it

      // if there are no errors
      if($("#name_error").text() == "" && $("#email_error").text() == "" && $("#phone_error").text() == "" && $("#message_error").text() == "") {
          // display a success message
          $("#success_message").css("color", "green").text("Your message has been sent!");
          // clear the form
          setTimeout(
            function(){$("#myForm").trigger("reset")}, 
            3000);
      } else {
          return false;
      }
  });
});


