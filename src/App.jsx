import{BrowserRouter as Router, Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import ThemeProvider from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import Navbar from "./components/Navbar";

function App(){
  return(
    <ThemeProvider>
      <Router>
    <div className="min-h-screen p-4 bg-white dark:bg-gray-900 dark:text-white transition-colors">
      <Navbar/>
      <ThemeToggle/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/recipe/:id" element={<RecipeDetail/>}/>
      </Routes>
    </div>
  </Router>
  </ThemeProvider>
  );
}

export default App;