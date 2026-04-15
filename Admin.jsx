import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

export default function Admin() {
  const [recipes, setRecipes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState("");
  const [category, setCategory] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes(saved);
  }, []);

  const saveToLocalStorage = (updatedRecipes) => {
    localStorage.setItem("recipes", JSON.stringify(updatedRecipes));
  };

  const openModal = () => setModalOpen(true);
  const closeModal = () => {
    setModalOpen(false);
    setImage(null);
    setTitle("");
    setMinutes("");
    setCategory("");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addRecipe = () => {
    if (!title || !minutes || !category || !image) {
      alert("Iltimos barcha maydonlarni to‘ldiring!");
      return;
    }
    const newRecipe = { id: Date.now(), title, minutes, category, image, favorite: false };
    const updated = [...recipes, newRecipe];
    setRecipes(updated);
    saveToLocalStorage(updated);
    toast.success("✅ Ma'lumot Recipes sahifasiga qo‘shildi!");
    closeModal();
  };

  const deleteRecipe = (id) => {
    if (window.confirm("O'chirmoqchimisiz?")) {
      const updated = recipes.filter(r => r.id !== id);
      setRecipes(updated);
      saveToLocalStorage(updated);
      toast.success("🗑️ Ma'lumot o‘chirildi!");
    }
  };

  const toggleFavorite = (id) => {
    const updated = recipes.map(r => r.id === id ? {...r, favorite: !r.favorite} : r);
    setRecipes(updated);
    saveToLocalStorage(updated);
  };

  const Header = () => (
    <header className="nav">
      <div className="logo">Foodieland<span>.</span></div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/recipes">Recipes</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About Us</Link>
      </nav>
      <button onClick={openModal} className="add-btn">Add Recipe</button>
    </header>
  );

  return (
    <div>
      <Header />
      <h1>🔥 Admin Panel</h1>

      <div className="cards">
        {recipes.map(r => (
          <div className="card" key={r.id}>
            <div
              className="favorite"
              style={{ color: r.favorite ? "#ff5e57" : "#fff" }}
              onClick={() => toggleFavorite(r.id)}
            >
              ❤️
            </div>
            <img src={r.image} alt={r.title} className="card-img"/>
            <h3>{r.title}</h3>
            <p>⏰ {r.minutes} min</p>
            <p>🍽 {r.category}</p>
            <button onClick={() => deleteRecipe(r.id)} className="delete-btn">Delete</button>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="modal">
          <div className="modal-box">
            <h2>Add Recipe</h2>
            <input type="file" onChange={handleImage} className="input-field"/>
            <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="input-field"/>
            <input type="number" placeholder="Minutes" value={minutes} onChange={e => setMinutes(e.target.value)} className="input-field"/>
            <select value={category} onChange={e => setCategory(e.target.value)} className="input-field">
              <option value="">Select Category</option>
              <option value="Snack">Snack 🍿</option>
              <option value="Fish">Fish 🐟</option>
              <option value="Breakfast">Breakfast 🍳</option>
              <option value="Healthy">Healthy 🥗</option>
              <option value="Meat">Meat 🥩</option>
              <option value="Sweet">Sweet 🍰</option>
              <option value="Noodles">Noodles 🍜</option>
            </select>
            <div className="modal-buttons">
              <button className="add-btn" onClick={addRecipe}>Add</button>
              <button className="delete-btn" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={2000}/>

      <style>{`
        body { font-family: Arial; margin:0; padding:0; background:#f5f5f5; }
        .nav { display:flex; justify-content:space-between; align-items:center; padding:10px 20px; background:#333; color:white; }
        .nav a { color:white; margin-right:10px; text-decoration:none; }
        .add-btn { background:#4CAF50; color:white; padding:5px 10px; border:none; border-radius:4px; cursor:pointer; }
        .cards { display:flex; flex-wrap:wrap; gap:15px; padding:20px; }
        .card { background:white; padding:10px; border-radius:8px; width:180px; text-align:center; position:relative; box-shadow:0 2px 5px rgba(0,0,0,0.2); }
        .card-img { width:100%; height:120px; object-fit:cover; border-radius:6px; }
        .favorite { position:absolute; top:8px; right:8px; cursor:pointer; font-size:16px; }
        .delete-btn { margin-top:5px; background:#f44336; color:white; border:none; padding:5px 10px; cursor:pointer; border-radius:4px; }
        .modal { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; }
        .modal-box { background:white; padding:20px; border-radius:10px; width:300px; display:flex; flex-direction:column; gap:10px; }
        .input-field { padding:5px; border-radius:4px; border:1px solid #ccc; width:100%; }
        .modal-buttons { display:flex; justify-content:space-between; margin-top:10px; }
      `}</style>
    </div>
  );
} 