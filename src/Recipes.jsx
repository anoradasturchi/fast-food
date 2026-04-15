
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recipes")) || [];
    setRecipes(saved);
  }, []);

  const toggleFavorite = (id) => {
    const updated = recipes.map((r) =>
      r.id === id ? { ...r, favorite: !r.favorite } : r
    );
    setRecipes(updated);
    localStorage.setItem("recipes", JSON.stringify(updated));
  };

  const Header = () => (
    <header className="nav">
      <div className="logo">Foodieland<span>.</span></div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/recipes">Recipes</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
        <Link to="/admin">Admin</Link>
      </nav>
    </header>
  );

  return (
    <div>
      <Header />

      <h1 className="title">🍽 Recipes</h1>

      <div className="cards">
        {recipes.length === 0 && <p>Hali hech narsa yo‘q</p>}
        {recipes.map((r) => (
          <div className="card" key={r.id}>
            <div
              className="favorite"
              style={{ color: r.favorite ? "red" : "white" }}
              onClick={() => toggleFavorite(r.id)}
            >
              ❤️
            </div>

            <img src={r.image} className="card-img" />
            <h3>{r.title}</h3>
            <p>⏰ {r.minutes} min</p>
            <p>🍽 {r.category}</p>
          </div>
        ))}
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h1>Everyone can be a chef in their own kitchen</h1>
          <p>Cooking made simple and fun for everyone</p>
          <button>Learn More</button>
        </div>

        <div className="hero-right">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/046/822/681/small/a-chef-in-uniform-holding-a-tray-of-food-isolated-on-a-transparent-background-png.png" />
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="instagram">
        <h2>Check out @foodieland on Instagram</h2>
        <p className="insta-desc">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit
        </p>

        <div className="insta-wrapper">
          {[
            "https://i.pinimg.com/736x/21/44/cb/2144cbbe46b85eac1fd7a783efcc867d.jpg",
            "https://static.vecteezy.com/system/resources/thumbnails/052/647/437/small/fluffy-pancakes-with-fresh-berries-png.png",
            "https://www.pngplay.com/wp-content/uploads/2/Onion-Background-PNG-Image.png",
            "https://p7.hiclipart.com/preview/204/903/702/sirloin-steak-grilling-meat-churrasco-grilled-beef-steak.jpg",
          ].map((img, i) => (
            <div className="ig-post" key={i}>
              <div className="ig-header">
                <div className="ig-user">
                  <div className="ig-avatar"></div>
                  <div>
                    <h4>Foodieland</h4>
                    <span>Tokyo, Japan</span>
                  </div>
                </div>
                <span>•••</span>
              </div>

              <img src={img} className="ig-img" />

              <div className="ig-actions">
                <span>❤️ 💬 📤</span>
                <span>🔖</span>
              </div>

              <div className="ig-footer">
                <p><b>Foodieland</b> Delicious food vibes...</p>
                <small>Liked by 44,686 people</small>
              </div>
            </div>
          ))}
        </div>

        <button className="insta-btn">Visit Our Instagram 📷</button>
      </section>

      {/* SUBSCRIBE */}
      <section className="subscribe">
        <h1>Deliciousness to your inbox</h1>
        <p>Lorem ipsum dolor sit amet</p>

        <div className="subscribe-box">
          <input placeholder="Your email address..." />
          <button>Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <h2>Foodieland<span>.</span></h2>

          <div className="links">
            <Link to="/recipes">Recipes</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <p>© 2020 Flowbase. Powered by Webflow</p>

          <div className="socials">
            <div className="icon fb">
              <FaFacebookF />
            </div>

            <div className="icon tw">
              <FaTwitter />
            </div>

            <div className="icon ig">
              <FaInstagram />
            </div>
          </div>
        </div>
      </footer>

      {/* CSS */}
      <style>{`
        body { margin:0; font-family:Arial; background:#f5f5f5; }

        .nav { display:flex; justify-content:space-between; padding:15px 25px; background:#222; color:white; }
        .nav a { color:white; margin-left:10px; text-decoration:none; }

        .title { text-align:center; margin:20px 0; }

        .cards { display:flex; flex-wrap:wrap; gap:15px; padding:20px; }

        .card { background:white; width:180px; padding:10px; border-radius:10px; position:relative; }
        .card-img { width:100%; height:120px; object-fit:cover; }

        .favorite { position:absolute; top:8px; right:8px; cursor:pointer; }

        .hero { display:flex; justify-content:space-between; align-items:center; padding:60px; background:white; }

        .hero-right img { max-width:400px; }

        .instagram { padding:60px 20px; text-align:center; background:#eaf6fb; }

        .insta-wrapper { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }

        .ig-post { background:white; border-radius:12px; overflow:hidden; }

        .ig-img { width:100%; height:250px; object-fit:cover; }

        .insta-btn { margin-top:30px; padding:12px 25px; background:black; color:white; border-radius:25px; }

        .subscribe { background:#eaf6fb; padding:60px; text-align:center; }

        .subscribe-box { display:flex; background:white; max-width:400px; margin:20px auto; border-radius:30px; padding:5px; }
        .subscribe-box input { flex:1; border:none; padding:10px; }
        .subscribe-box button { background:black; color:white; border:none; padding:10px 20px; border-radius:20px; }

        .footer { padding:40px; background:white; }

        .footer-top { display:flex; justify-content:space-between; }

        .links a { margin-left:15px; color:black; text-decoration:none; }

        .footer-bottom { display:flex; justify-content:space-between; margin-top:20px; }

        .socials span { margin-left:10px; }
      `}</style>
    </div>
  );
}