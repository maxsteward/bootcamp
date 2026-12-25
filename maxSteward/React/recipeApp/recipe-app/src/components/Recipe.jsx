import "../RecipeApp.css";
import PropTypes from 'prop-types'

function Recipe({ title, ingredients, image, steps }) {
  const ingredientsList = ingredients.map(function (item, index) {
    return <li key={index}>{item}</li>;
  });

  Recipe.PropTypes = {
    title: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.string).isRequired,
    steps: PropTypes.arrayOf(PropTypes.object)
  }

  Recipe.defaultProps = {
    title: "Test",
    steps: [
      {"Step 1": "Test Step 1"},
      {"Step 2": "Test Step 2"}
    ],
    ingredients: ['ing1', 'ing2']
  }

  const stepsList = steps.map(function (step, index) {
    let stepName = Object.keys(step)[0];
    let stepValue = step[stepName];
    return (
      <div key={index} className="steps">
        <strong>{stepName}:</strong>
        <br />
        <p>{stepValue}</p>
      </div>
    );
  });

  return (
    <div className="recipe-card">
      <h4>Recipe for {title}</h4>
      <img src={image} alt={`Image of ${title}`} />
      <h4>Ingredients are:</h4>
      <ul>{ingredientsList}</ul>
      <h4>Steps:</h4>
      {stepsList}
    </div>
  );
}

export default Recipe;
