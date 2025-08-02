import { useEffect, useState } from 'react'
import axios from 'axios'
import RecipeCard from '../components/RecipeCard'

export default function Home() {
  const [recipes, setRecipes] = useState([])
  const [showFavs, setShowFavs] = useState(false)

  useEffect(() => {
    axios.get('https://dummyjson.com/recipes')
      .then(res => setRecipes(res.data.recipes))
      .catch(err => console.error(err))
  }, [])

  const filteredRecipes = showFavs
    ? recipes.filter(r => (JSON.parse(localStorage.getItem('favorites')) || []).includes(r.id))
    : recipes

  return (
    <div>
      <button 
        onClick={() => setShowFavs(!showFavs)} 
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        {showFavs ? "Show All Recipes" : "Show Favorites"}
      </button>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          <p>No recipes found.</p>
        )}
      </div>
    </div>
  )
}
