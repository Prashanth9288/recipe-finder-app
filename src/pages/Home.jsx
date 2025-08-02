import{useEffect,useState} from "react";

import axios from "axios";

import RecipeCard from "../components/RecipeCard";

export default function Home(){
  const {recipes,setRecipes}=useState({});

  useEffect(()=>{
    axios.get("https://WWW.themealdb.com/api/json/v1/1/search.php?s=")
    .then(res=>setRecipes(res.data.meals))
    .catch(err=>console.error(err));
  },[]);


return (
  <div className="grid grid-cols-3 gap-4 p-4">
    {recipes && recipes.map(recipe =>(
      <RecipeCard key={recipe.idMeal} recipe={recipe} />
    ))}
  </div>
)
}