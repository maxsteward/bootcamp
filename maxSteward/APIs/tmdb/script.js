


//     // It's time to consume our API.
// So let us think about this for a moment. What do we need to do?
// • Need a function that runs when button is clicked
// • Need to fetch data from a specific url
// • Need url endpoint for the API: 
// • Display results in browser by sending to p tag in html
// • Make sure there are no errors


// example endpoint from TMDB:
// 'https://api.themoviedb.org/3/search/movie?query=Jack+Reacher&api_key=API_KEY'
// let endpoint = ${baseUrl}/search/movie?query=${title}&api_key=${api_key};



// let baseURL = `https://website.com/api;
// let api_key = `YOUR_TMDB_API_KEY`;
// let endpoint = `${baseUrl}/search/movie?query=${<JSON response value, ex: 'title'>}&api_key=${api_key}`;
// let title = $("#<whatever, 'movie', for example>").val()






// ------------------ My API Consumption Template ----------------------------


$(document).ready(function() {
        console.log("Uhh, *tap tap* ...is this thing on?");
});



function searchMovie(query) {

let baseURL = `https://api.themoviedb.org/3`;
let api_key = `YOUR_TMDB_API_KEY`;
let endpoint = `${baseUrl}/search/movie?query=${title}&api_key=${api_key}`;
let title = `$("movie").val()`;

    fetch(endpoint)
    .then(function(response) {
        // if we can't connect, throw err
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            // if we can, it should parse the response (as JSON):
        return response.json(); 
        }
    })

    .then(function(data) {
            // Process data. For example, logging it.
        console.log(data);

        // check if there are no matches
        if (data.results.length === 0) {
            console.log('No matches found.');
            $('#movieResults').html('<p>No matches found.</p>');
            return;
        }

            // Example of processing data: Display the titles of the movies
            // note to self: doing an arrow function for practice but compare to the above to see how it's easier!
        data.results.forEach(movie => {

            // Log each movie's title
            console.log(movie.title);
        });
    })

    .catch(error => {
        console.error('Err:', error);
    });
};

// Ex: how to use this: simply put the movie title in quotes below 
searchMovie("Space Jam");




