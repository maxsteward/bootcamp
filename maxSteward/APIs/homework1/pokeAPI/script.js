$(document).ready(function () {

  let offset = 0;

  function fetchPokemons(endpoint) {
    fetch(endpoint)
      .then(function (response) {
        if (!response.ok) {
          throw Error(response.statusText);
        }
        return response.json();
      })
      .then(function (data) {
        $("#pokemonDisplay").empty();
        let pokemons = data.results || [data];
        pokemons.forEach(function (pokemon) {
          let detailEndpoint = pokemon.url || endpoint;
          fetch(detailEndpoint)
            .then(function (response) {
              return response.json();
            })
            .then(function (details) {
              let types = details.types
                .map(function (type) {
                  return type.type.name;
                })
                .join(", ");
              $("#pokemonDisplay").append(
                $("<p>").html("" + details.name + "<br>" + "("  + types + ")"),
                $("<img>").attr("src", details.sprites.front_default)
              );
            });
        });
      })
      .catch(function (error) {
        console.error("Fetch error:", error);
      });
  }

  fetchPokemons("https://pokeapi.co/api/v2/pokemon?limit=10&offset=" + offset);

  $("#next").click(function () {
    offset += 10;
    fetchPokemons(
      "https://pokeapi.co/api/v2/pokemon?limit=10&offset=" + offset
    );
  });

  $("#search").click(function () {
    let name = $("#pokemonName").val().trim().toLowerCase();
    fetchPokemons("https://pokeapi.co/api/v2/pokemon/" + name);
  });
});
