$(document).ready(() => {
    $("img").attr(
      "src",
      "https://images.dog.ceo/breeds/hound-basset/n02088238_11846.jpg"
    );
  
    $("button").on("click", function () {
      endpoint = "https://dog.ceo/api/breeds/image/random";
  
      // baseUrl = 'https://kinduff.github.io/'
    //   endpoint = "https://kinduff.github.io/dog-api/"
  
      fetch(endpoint)
        .then((response) => {
          // parse the response by passing it down (returning it) to the next method, which is .then
          return response.json();
          if (!response.ok) {
            throw new Error(
              `Cannot connect, status is ${response.status}, error is ${response.statusText}`
            );
          }
        })
  
        .then((data) => {
          // do something with the data (ex: only show us the 'message' value from the key value pairs)
          console.log("data is:", data.message);
          // jquery to do change the src attribute to 'data.message')
          $("img").attr("src", data.message);
        })
  
        .catch((error) => {
          // what if there's an error? if there's an issue with the promise, it will catch it. If the server returns an error such as 404 however, catch doesn't 'catch' this. However if you were to use logic such as if (!response.ok) else return something, this would work
        });
    });
  });
  


  