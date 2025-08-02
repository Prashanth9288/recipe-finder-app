import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";


export default function ThemeToggle(){
  const{toggleTheme,theme}=useContext(ThemeContext);
  return(
    <button onClick={toggleTheme} className="p-2 bg-gray-300 rounder">Toggle Theme</button>
  );
}



