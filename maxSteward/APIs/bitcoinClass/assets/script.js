$(document).ready(function () {
  console.log("test!");

  $("#btn").on("click", () => {
    let endpoint = "https://api.coindesk.com/v1/bpi/currentprice.json";

    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(response.statusText);
        }
        return response.json();
      })
      .then((data) => {
        console.log("data is:", data);

        let country = $("input[name='country']:checked").val();
        console.log("country selected is:", country);

        if (data.bpi[country] && data.bpi[country].USD) {
          console.log("drilling down:", data.bpi[country].USD.rate_float);

          let rate = data.bpi[country].USD.rate_float.toFixed(2);
          console.log("rate is:", rate);

          let symbol = data.bpi[country].USD.symbol;
          console.log("symbol is:", symbol);
        } else {
          console.log("Country data not found in response");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  });
});
