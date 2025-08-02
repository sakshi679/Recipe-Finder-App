import { Link } from "react-router-dom";

function RecipeCard({ recipe, isFavorite, toggleFavorite }) {
  return (
    <div className="recipe-card">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="recipe-image"
      />

      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.name}</h3>
        <p className="recipe-cuisine">{recipe.cuisine}</p>

        <div className="recipe-actions">
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className="heart-icon"
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>

          <Link
            to={`/recipe/${recipe.id}`}
            className="view-link"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
