import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function RecipeDetail() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)

  useEffect(() => {
    axios.get(`https://dummyjson.com/recipes/${id}`)
      .then(res => setRecipe(res.data))
      .catch(err => console.error(err))
  }, [id])

  if (!recipe) return <p className="mt-4">Loading recipe...</p>

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} className="w-full rounded mb-4" />
      <h3 className="text-xl font-semibold mb-1">Cuisine: {recipe.cuisine}</h3>
      <h4 className="text-md font-medium mb-2">Ingredients:</h4>
      <ul className="list-disc pl-5">
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <h4 className="text-md font-medium mt-3 mb-1">Instructions:</h4>
      <p className="text-justify">{recipe.instructions}</p>
    </div>
  )
}
