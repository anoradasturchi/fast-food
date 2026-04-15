import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { useState } from "react";
import Home from "../Home";
import Recipes from "./Recipes";
import Admin from "../Admin";
import Contact from "../src/Contact";
import Blog from "../src/Blog";
import About from "../src/About"
 export default function App() {
  const [recipes, setRecipes] = useState([]);

  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin setRecipes={setRecipes} />} />
        <Route path="/recipes" element={<Recipes recipes={recipes} />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
  );
}
