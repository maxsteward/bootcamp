$(document).ready(function () {
  $("#name").on("blur", function () {
    var input = $(this).val();
    var wordArr = input.split(" ");
    if (wordArr.length < 2 || input.length < 6) {
      $(".error").text("Name must be at least 5 characters and 2 words!");
    } else {
      $(".error").text("");
    }
  });
  //     $( '#email').on('blur', function() {
  //     var input = $(this).val()
  //     var wordArr = input.split(' ')
  //     if(wordArr.length < 2 || input.length < 6){
  //         $('.error').text('Name must be at least 5 characters and 2 words!');
  //     }else{
  //         $('.error').text('');
  //     }
  // })

  $("#phone").on("blur", function () {
    var input = $(this).val();
    var wordArr = input.split(" ");
    if (wordArr.length < 2 || input.length < 6) {
      $(".error").text("Name must be at least 5 characters and 2 words!");
    } else {
      $(".error").text("");
    }
  });
  $("#message").on("blur", function () {
    var input = $(this).val();
    var wordArr = input.split(" ");
    if (wordArr.length < 2 || input.length < 6) {
      $(".error").text("Name must be at least 5 characters and 2 words!");
    } else {
      $(".error").text("");
    }
  });

  document.getElementById("btn").addEventListener("click", function (event) {
    event.preventDefault();
  });
});
