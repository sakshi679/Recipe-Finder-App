import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`).then((res) => {
      setRecipe(res.data);
    });
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-2">{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} className="w-full h-60 object-cover rounded mb-4" />
      <p className="mb-2">Cuisine: {recipe.cuisine}</p>
      <p className="whitespace-pre-wrap">{recipe.instructions}</p>
    </div>
  );
}

export default RecipeDetail;
