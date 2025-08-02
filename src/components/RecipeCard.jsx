import { useState } from "react";
import {link} from "react-router-dom";

export default function RecipeCard({recipe}){
  const[isFav,setIsFav]=useState(false);

  return(
    <div className="border rounded-lg p-3 shadow">
      <img src="{recipe.strMealThumb}" alt="{recipe.strMeal}" className="w-full rounded" />
      <h3 className="text-lg font-bold">{recipe.strMeal}</h3>
      <p>{recipe.strCategory}</p>
      <button onClick={()=>setIsFav(!isFav)}
        className="text-red-500 text-2xl">
          {isFav ? "like" : "dislike"} 
      </button>
      <link to={`/recipe/${recipe.isMeal}`} className="text-blue-500 block mt-2">
      View Details</link>
    </div>
  )
}