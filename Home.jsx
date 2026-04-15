import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const openModal = () => setModalOpen(true);
  const closeModal = () => {
    setModalOpen(false);
    setEmail("");
    setPassword("");
  };

  const handleSignup = () => {
    if (!email || !password) {
      alert("Iltimos Email va Passwordni to‘ldiring!");
      return;
    }
    closeModal();
    navigate("/admin");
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
        <Link to="/admin">Admin</Link>
      </nav>
      <div className="icons">
        <button className="signup" onClick={openModal}>Sign Up</button>
      </div>
    </header>
  );

  // Siz faqat linklarini o'zgartirasiz
  const categories = [
    { name: "Breakfast", img: "https://static.vecteezy.com/system/resources/previews/059/063/808/non_2x/delicious-and-hearty-full-english-breakfast-plate-with-fried-eggs-sausages-toast-beans-and-tomatoes-isolated-on-transparent-background-png.png" },
    { name: "Vegan", img: "https://static.vecteezy.com/system/resources/thumbnails/058/696/521/small/vegan-bowl-vibrant-plant-based-food-on-transparent-background-png.png" },
    { name: "Meat", img: "https://p7.hiclipart.com/preview/938/599/672/beefsteak-chophouse-restaurant-steak-sandwich-ribs-grill-steak.jpg" },
    { name: "Dessert", img: "https://www.nicepng.com/png/detail/106-1064558_food-dessert-png.png" },
    { name: "Lunch", img: "https://img.freepik.com/free-psd/roasted-chicken-dinner-platter-delicious-feast_632498-25445.jpg?semt=ais_hybrid&w=740&q=80" },
    { name: "Chocolate", img: "https://img.freepik.com/free-photo/front-view-sweet-pancakes-with-cakes-cookies-wooden-desk_140725-89575.jpg?semt=ais_hybrid&w=740&q=80" },
  ];

  return (
    <div>
      <Header />

      {/* Hero */}
      <section className="hero">
        <div className="left">
          <div className="badge">🔥 Hot Recipes</div>
          <h1>Spicy delicious chicken wings</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
        </div>
        <div className="right">
          <img src="https://data.daryo.uz/media/cache/2020/10/Dulcesysalados-1024x680.jpg" alt="Hero" />
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Categories</h2>
        <div className="categories-list">
          {categories.map((cat, i) => (
            <div className="category-card" key={i}>
              <img src={cat.img} alt={cat.name} />
              <div className="category-label">{cat.name}</div>
            </div>
          ))}
        </div>
      </section>

      {modalOpen && (
        <div className="modal">
          <div className="modal-box">
            <h2>Sign Up</h2>
            <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <div>
              <button onClick={handleSignup}>Sign Up</button>
              <button onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        body { margin:0; font-family:Arial; background:#f5f5f5; }
        .nav { display:flex; justify-content:space-between; align-items:center; padding:10px 20px; background:#333; color:white; flex-wrap:wrap; }
        .nav a { color:white; margin-right:10px; text-decoration:none; }
        .signup { background:#4CAF50; color:white; padding:5px 10px; border:none; border-radius:4px; cursor:pointer; }

        .hero { display:flex; flex-wrap:wrap; padding:20px; background:#ffeedd; margin-bottom:30px; }
        .hero .left { flex:1; min-width:250px; margin-bottom:20px; }
        .hero .right { flex:1; min-width:250px; }
        .hero img { width:100%; border-radius:10px; }

        .categories { width:100%; padding:20px; background:#fff; }
        .categories h2 { text-align:center; margin-bottom:20px; font-size:24px; }
        .categories-list { display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:20px; justify-items:center; }
        .category-card { display:flex; flex-direction:column; align-items:center; background:#f9f9f9; border-radius:15px; padding:15px; cursor:pointer; transition:0.3s; box-shadow:0 4px 15px rgba(0,0,0,0.15); width:150px; }
        .category-card:hover { transform:translateY(-8px); }
        .category-card img { width:100%; height:120px; object-fit:contain; border-radius:8px; }
        .category-label { margin-top:10px; font-weight:bold; text-align:center; font-size:14px; color:#333; }
      `}</style>
    </div>
  );
}