
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
const About = () => {
  const navigate = useNavigate();

  const s = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '20px 20px', fontFamily: 'Inter, sans-serif' },
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', marginBottom: '40px' },
    title: { fontSize: '48px', fontWeight: '800', margin: '20px 0' },
    metaRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
    mainContent: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' },
    videoBox: { borderRadius: '30px', overflow: 'hidden', height: '500px', position: 'relative' },
    nutrition: { background: '#E7FAFE', borderRadius: '30px', padding: '30px', display: 'flex', flexDirection: 'column' },
    nutriLine: { display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #d0e7ee', color: '#000', fontWeight: '500' },
    // Yangi qo'shilgan qismlar uchun stillar
    recommendSection: { marginTop: '80px', textAlign: 'center' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '40px', textAlign: 'left' },
    footer: { marginTop: '100px', padding: '40px 0', borderTop: '1px solid #eee' }
  };

  const recommendations = [
    { id: 1, title: "Mixed Tropical Fruit Salad with Superfood Boosts", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400", time: "30 Minutes", category: "Healthy" },
    { id: 2, title: "Big and Juicy Wagyu Beef Cheeseburger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", time: "30 Minutes", category: "Western" },
    { id: 3, title: "Healthy Japanese Fried Rice with Asparagus", image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?w=400", time: "30 Minutes", category: "Healthy" },
    { id: 4, title: "Cauliflower Walnut Vegetarian Taco Meat", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400", time: "30 Minutes", category: "Eastern" }
  ];

  return (
    <div style={s.container}>
      {/* --- HEADER (Sizning kodingiz) --- */}
      <header style={s.nav}>
        <h2 style={{ fontWeight: '900' }}>Foodieland<span style={{ color: 'orange' }}>.</span></h2>
        <div style={{ display: 'flex', gap: '30px' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#000' }}>Home</Link>
          <Link to="/recipes" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Recipes</Link>
          <Link to="/blog" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Blog</Link>
          <Link to="/contact" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>Contact</Link>
          <Link to="/about" style={{ textDecoration: 'none', color: '#000', fontWeight: '500' }}>About us</Link>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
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
      </header>

      <h1 style={s.title}>Health Japanese Fried Rice</h1>

      {/* --- META INFO (Sizning kodingiz) --- */}
      <div style={s.metaRow}>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '40px', height: '40px', background: '#eee', borderRadius: '50%' }}></div>
            <div><b>John Smith</b><br /><small style={{ color: '#666' }}>15 March 2022</small></div>
          </div>
          <div style={{ borderLeft: '1px solid #ccc', paddingLeft: '20px' }}>
            <small style={{ fontWeight: 'bold' }}>PREP TIME</small><br />15 Minutes
          </div>
          <div style={{ borderLeft: '1px solid #ccc', paddingLeft: '20px' }}>
            <small style={{ fontWeight: 'bold' }}>COOK TIME</small><br />15 Minutes
          </div>
          <div style={{ borderLeft: '1px solid #ccc', paddingLeft: '20px' }}>🍴 Chicken</div>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', background: '#E7FAFE' }}>🖨️</button>
          <button style={{ width: '50px', height: '50px', borderRadius: '50%', border: 'none', background: '#E7FAFE' }}>📤</button>
        </div>
      </div>

      {/* --- MAIN CONTENT (Sizning kodingiz) --- */}
      <div style={s.mainContent}>
        <div style={s.videoBox}>
          <img src="https://images.unsplash.com/photo-1512132411229-c30391241dd8?q=80&w=1000" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="food" />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80px', height: '80px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', cursor: 'pointer' }}>▶</div>
        </div>

        <div style={s.nutrition}>
          <h3 style={{ marginBottom: '20px' }}>Nutrition Information</h3>
          <div style={s.nutriLine}><span>Calories</span> <span style={{ color: '#666' }}>219.9 kcal</span></div>
          <div style={s.nutriLine}><span>Total Fat</span> <span style={{ color: '#666' }}>10.7 g</span></div>
          <div style={s.nutriLine}><span>Protein</span> <span style={{ color: '#666' }}>7.9 g</span></div>
          <div style={s.nutriLine}><span>Carbohydrate</span> <span style={{ color: '#666' }}>22.3 g</span></div>
          <div style={s.nutriLine}><span>Cholesterol</span> <span style={{ color: '#666'}}>37.4 mg</span></div>

          <div style={{ marginTop: 'auto', textAlign: 'center', color: '#666', fontSize: '13px' }}>
            adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </div>
        </div>
      </div>

      {/* --- YANGI QO'SHILGAN: RECOMMENDATIONS SECTION (image_fa2dcc.jpg) --- */}
      <section style={s.recommendSection}>
        <h2 style={{ fontSize: '36px', fontWeight: '700' }}>You may like these recipe too</h2>
        <div style={s.grid}>
          {recommendations.map((item) => (
            <div key={item.id} style={{ cursor: 'pointer' }} onClick={() => window.scrollTo(0, 0)}>
              <div style={{ borderRadius: '20px', overflow: 'hidden', aspectRatio: '4/3', position: 'relative' }}>
                <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="food" />
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: '#fff', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>❤️</div>
              </div>
              <h4 style={{ margin: '15px 0 10px 0', fontSize: '16px' }}>{item.title}</h4>
              <div style={{ display: 'flex', gap: '15px', fontSize: '12px', color: '#666' }}>
                <span>⏱ {item.time}</span>
                <span>🍴 {item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- YANGI QO'SHILGAN: FOOTER (image_fa2dcc.jpg) --- */}
      <footer style={s.footer}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontWeight: '900', margin: 0 }}>Foodieland<span style={{ color: 'orange' }}>.</span></h2>
            <p style={{ color: '#666', marginTop: '10px' }}>Lorem ipsum dolor sit amet, consectetupisicing elit,</p>
          </div>
          <div style={{ display: 'flex', gap: '30px', fontWeight: '600' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#000' }}>Home</Link>
            <Link to="/recipes" style={{ textDecoration: 'none', color: '#000' }}>Recipes</Link>
            <Link to="/blog" style={{ textDecoration: 'none', color: '#000' }}>Blog</Link>
            <Link to="/contact" style={{ textDecoration: 'none', color: '#000' }}>Contact</Link>
            <Link to="/about" style={{ textDecoration: 'none', color: '#000' }}>About us</Link>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '50px', fontSize: '14px', color: '#666' }}>
          <p>© 2020 Flowbase. Powered by <span style={{ color: 'orange' }}>Webflow</span></p>
          <div style={{ display: 'flex', gap: '20px' }}>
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
    </div>
  );
};

export default About;