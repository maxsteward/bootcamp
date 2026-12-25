$(document).ready( () => {
    // console.log(`js is linked and jquery is working`)

    $("#buttonClick").on("click", () => {

        // https://api.themoviedb.org/3/search/movie?query=Jack+Reacher&api_key=YOUR_TMDB_API_KEY

        let baseUrl = `https://api.themoviedb.org/3`;

        let api_key = `YOUR_TMDB_API_KEY`;

        let title = $("#movie").val()

        let endpoint = `${baseUrl}/search/movie?query=${title}&api_key=${api_key}`

        fetch(endpoint)
        .then(response => {
            // if not ok status, send error message
            if(!response.ok) {
                throw new Error(`Cannot connect. Status is ${response.status}, error is ${response.statusText}`)
            } 
            // if ok, parse response
            return response.json()
        })
        .then(data => {
            // do something
            // show first result
            console.log(data.results[0])
            let firstResult = data.results[0]
            // if nothing matches search
            if(data.results.length == 0) {
                throw Error("No movies match your request")
            }
            $("#displayMovies").html(`
                Title: ${firstResult.title}
                <br><br>
                Description: ${firstResult.overview}
                <br><br>
                Released: ${firstResult.release_date}
            `)
        })
        .catch(error => {
            // what if there's an error?
            console.log(error)
            $("#displayMovies").html(error.message)
        })



    })

})