import { useEffect, useState } from "react";
import {useParams} from "react-router-dom";
import axios from "axios";

export default function RecipeDetail(){
  const {id} = useParams();
  const [recipe,setRecipe]=useState(null);

  useEffect(()=>{
    axios.get(`https://WWW.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res=>setRecipe(res.data.meals[0]));
  },[id]);

  if(!recipe) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold">{recipe.strMeal}</h2>
      <img src="recipe-strMealThumb" alt="recipe.strMeal" />
      <p className="mt-2">{recipe.strInstructions}</p>
    </div>
  )
}