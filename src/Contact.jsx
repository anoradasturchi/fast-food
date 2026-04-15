import React, { useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
// Ikonkalarni import qilish
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

// Sahifa o'zgarganda ekranni tepaga qaytarish
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// --- KOMPONENTLAR ---

const Navbar = () => (
  <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '30px 0', fontFamily: 'Inter, sans-serif' }}>
    <Link to="/" style={{ textDecoration: 'none', color: '#000' }}>
      <h2 style={{ fontWeight: '900', margin: 0, fontSize: '24px' }}>Foodieland<span style={{ color: '#FF7426' }}>.</span></h2>
    </Link>
    <div style={{ display: 'flex', gap: '40px' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Home</Link>
      <Link to="/recipes" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Recipes</Link>
      <Link to="/blog" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Blog</Link>
      <Link to="/contact" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Contact</Link>
      <Link to="/about" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>About us</Link>
    </div>
    
    {/* Ijtimoiy tarmoq ikonkalari */}
    <div style={{ display: 'flex', gap: '20px', fontSize: '18px' }}>
      <div className="icon fb" style={{ cursor: 'pointer' }}><FaFacebookF /></div>
      <div className="icon tw" style={{ cursor: 'pointer' }}><FaTwitter /></div>
      <div className="icon ig" style={{ cursor: 'pointer' }}><FaInstagram /></div>
    </div>
  </nav>
);

const Footer = () => (
  <footer style={{ padding: '80px 0 40px', marginTop: '100px', borderTop: '1px solid #eee', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
      <div>
        <h2 style={{ fontWeight: '900', margin: 0 }}>Foodieland<span style={{ color: '#FF7426' }}>.</span></h2>
        <p style={{ color: '#666', marginTop: '10px' }}>Lorem ipsum dolor sit amet, consectetupisicing elit,</p>
      </div>
      <div style={{ display: 'flex', gap: '30px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#000', fontWeight: '600' }}>Home</Link>
        <Link to="/recipes" style={{ textDecoration: 'none', color: '#000', fontWeight: '600' }}>Recipes</Link>
        <Link to="/blog" style={{ textDecoration: 'none', color: '#000', fontWeight: '600' }}>Blog</Link>
        <Link to="/contact" style={{ textDecoration: 'none', color: '#000', fontWeight: '600' }}>Contact</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#000', fontWeight: '600' }}>About us</Link>
      </div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #eee', paddingTop: '40px', color: '#999', fontSize: '14px' }}>
      <p>© 2020 Flowbase. Powered by <span style={{ color: '#FF7426' }}>Webflow</span></p>
      <div style={{ display: 'flex', gap: '20px', color: '#000', fontSize: '18px' }}>
        <FaFacebookF style={{ cursor: 'pointer' }} />
        <FaTwitter style={{ cursor: 'pointer' }} />
        <FaInstagram style={{ cursor: 'pointer' }} />
      </div>
    </div>
  </footer>
);

// --- ASOSIY KONTENT (SAHIFA) ---

const MainContent = () => {
  const recipes = [
    { id: 1, title: "Mixed Tropical Fruit Salad with Superfood Boosts", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400", time: "30 Minutes", cat: "Healthy" },
    { id: 2, title: "Big and Juicy Wagyu Beef Cheeseburger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", time: "30 Minutes", cat: "Western" },
    { id: 3, title: "Healthy Japanese Fried Rice with Asparagus", image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?w=400", time: "30 Minutes", cat: "Healthy" },
    { id: 4, title: "Cauliflower Walnut Vegetarian Taco Meat", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400", time: "30 Minutes", cat: "Eastern" }
  ];

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
      <Navbar />
      
      {/* 1. OSHPAZ VA KONTAKT (BIRINCHI) */}
      <h1 style={{ textAlign: 'center', fontSize: '56px', fontWeight: '800', marginTop: '40px', marginBottom: '60px' }}>Contact us</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '80px', alignItems: 'center', marginBottom: '100px' }}>
        <div style={{ borderRadius: '30px', overflow: 'hidden' }}>
          <img 
            src="https://static.vecteezy.com/system/resources/thumbnails/057/174/828/small/friendly-chef-with-a-warm-smile-and-crossed-arms-showcasing-culinary-passion-in-a-professional-kitchen-attire-chef-portrait-friendly-smiling-arms-crossed-transparent-background-free-png.png" 
            style={{ width: '100%' }} 
            alt="chef" 
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          <input placeholder="NAME" style={{ padding: '18px', borderRadius: '15px', border: '1px solid #eee', background: '#f9f9f9', outline: 'none' }} />
          <input placeholder="EMAIL ADDRESS" style={{ padding: '18px', borderRadius: '15px', border: '1px solid #eee', background: '#f9f9f9', outline: 'none' }} />
          <input placeholder="SUBJECT" style={{ padding: '18px', borderRadius: '15px', border: '1px solid #eee', background: '#f9f9f9', outline: 'none' }} />
          <select style={{ padding: '18px', borderRadius: '15px', border: '1px solid #eee', background: '#f9f9f9', outline: 'none' }}><option>Advertising</option></select>
          <textarea placeholder="MESSAGES" style={{ gridColumn: 'span 2', height: '150px', padding: '18px', borderRadius: '15px', border: '1px solid #eee', background: '#f9f9f9', resize: 'none', outline: 'none' }}></textarea>
          <button style={{ background: '#000', color: '#fff', padding: '18px 45px', borderRadius: '15px', border: 'none', fontWeight: 'bold', width: 'fit-content', cursor: 'pointer' }}>Submit</button>
        </div>
      </div>

      {/* 2. SUBSCRIBE BANNER (IKKINCHI) */}
      <div style={{ background: '#E7FAFE', borderRadius: '40px', padding: '60px', textAlign: 'center', position: 'relative', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '40px', fontWeight: '800' }}>Deliciousness to your inbox</h2>
        <p style={{ color: '#666', maxWidth: '600px', margin: '20px auto 40px' }}>Lorem ipsum dolor sit amet, consectetupisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliq...</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '30px' }}>
          <input placeholder="Your email address..." style={{ padding: '15px 25px', borderRadius: '15px', border: 'none', width: '300px', outline: 'none' }} />
          <button style={{ background: '#000', color: '#fff', padding: '15px 35px', borderRadius: '15px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Subscribe</button>
        </div>
      </div>

      {/* 3. TAOMLAR RO'YXATI (UCHINCHI) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '42px', fontWeight: '800', margin: 0 }}>Try this delicious recipe</h2>
        <p style={{ color: '#666', maxWidth: '400px' }}>Lorem ipsum dolor sit amet, consectetupisicing elit, sed do eiusmod tempor.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' }}>
        {recipes.map((r) => (
          <div key={r.id} style={{ cursor: 'pointer' }}>
            <img src={r.image} style={{ width: '100%', borderRadius: '25px', aspectRatio: '4/3', objectFit: 'cover' }} alt="food" />
            <h3 style={{ fontSize: '18px', margin: '15px 0' }}>{r.title}</h3>
            <div style={{ display: 'flex', gap: '15px', color: '#666', fontSize: '14px' }}>
              <span>⏱ {r.time}</span> <span>🍴 {r.cat}</span>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

// --- ROUTER SOZLAMASI ---
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/contact" element={<MainContent />} />
        <Route path="/recipes" element={<MainContent />} />
        <Route path="/blog" element={<MainContent />} />
        <Route path="/about" element={<MainContent />} />
      </Routes>
    </>
  );
}