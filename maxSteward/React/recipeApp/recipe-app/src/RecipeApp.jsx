import './RecipeApp.css'
import Recipe from './components/Recipe'


function RecipeApp() {

  return ( 
    
      (<div className="recipeApp">
        <h2>Recipe App</h2>
        <Recipe 
        title="Pasta" 
        ingredients={['flour', 'eggs', 'salt', 'water']}
        image="https://s3.amazonaws.com/accsoftwarebootcamp.com/7aco0Iu.jpeg"
        steps={[
          {"Step 1" : "Mix"},
          {"Step 2" : "Knead"},
          {"Step 3" : "Boil"}
        ]}
          />
      </div>))

  


return (
  <div className=' recipe-card'> <h4>Recipe for {title}</h4> <h4>Ingredients are:</h4>
  <ul>
  {ingredientsList}
  </ul>
  </div>
)};

export default RecipeApp;
