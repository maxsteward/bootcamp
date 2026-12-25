$(document).ready( () => {
    // console.log(`js is linked and jquery is working`)

    $("img").attr("src", "https://images.dog.ceo/breeds/pointer-germanlonghair/hans4.jpg")

    $("button").on("click", function(){

        endpoint = 'https://dog.ceo/api/breeds/image/random'

        fetch(endpoint)
        .then((response) => {
            // parse the response
            if (!response.ok) {
                throw new Error(`Cannot connect, status is ${response.status}, error is ${response.statusText}`)
            }
            let something = response.json()
            console.log("something:", something)
            return something
        })
        .then((data) => {
            // do something with the data
            console.log("data is:", data.message)
            // take data.message and inserting it into the img attribute src
            $("img").first().attr("src", data.message)
            
        })
        .catch((error) => {
            // what if there's an error?
            console.log("Error:", error)
        })

        
    })


})