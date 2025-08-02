import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function RecipeCard({ recipe }) {
  const [fav, setFav] = useState(false)

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('favorites')) || []
    setFav(storedFavs.includes(recipe.id))
  }, [recipe.id])

  const toggleFavorite = () => {
    const storedFavs = JSON.parse(localStorage.getItem('favorites')) || []
    let updatedFavs
    if (storedFavs.includes(recipe.id)) {
      updatedFavs = storedFavs.filter(id => id !== recipe.id)
    } else {
      updatedFavs = [...storedFavs, recipe.id]
    }
    localStorage.setItem('favorites', JSON.stringify(updatedFavs))
    setFav(!fav)
  }

  return (
    <div className="border rounded-lg shadow p-3 bg-white dark:bg-gray-800">
      <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-semibold mt-2">{recipe.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{recipe.cuisine}</p>
      <button onClick={toggleFavorite} className="text-xl mt-2">
        {fav ? "**" : "*"}
      </button>
      <Link to={`/recipe/${recipe.id}`} className="block mt-2 text-blue-500 hover:underline">
        View Details
      </Link>
    </div>
  )
}
