$(document).ready( () => {
    // console.log(`js is linked and jquery is working`)

    $('#btn').on('click', () => {

        let endpoint = 'https://api.coindesk.com/v1/bpi/currentprice.json'

        fetch(endpoint)
        .then(response => {
            // parse the response
            // console.log("response is:", response)
            if(!response.ok) {
                throw Error(response.statusText)
            } return response.json()
        })
        .then(data => {
            console.log("data is:", data)
            // do something with the data

            let country = $("input[name='country']:checked").val()

            console.log("country selected is:", country)

            // drill down in data to get the rate_float
            let rate = data.bpi[country].rate_float.toFixed(2)
            console.log("rate is:", rate)
            let symbol = data.bpi[country].symbol
            console.log("symbol is:" , symbol)
            // display symbol and rate in browser
            $('#displayPrice').html(`${symbol}${rate}`)

        })
        .catch(error => {
            // console.log("Error:", error)
            console.error("Error from network:", error)
        })





    // closing btn.on.click
    })
// closing document.ready
})