// import React, { useEffect, useState } from 'react';
// // Agar Firebase ishlatmasangiz, bu qatorni o'chirib tashlashingiz mumkin
// // import { db } from '../firebase/firebaseConfig'; 
// // import { collection, getDocs } from 'firebase/firestore';

// // --- RASMDA KORSATILGAN 8 TA TAOM MA'LUMOTLARI (STATIC DATA) ---
// const initialRecipes = [
//   {
//     id: 1,
//     title: "Mixed Tropical Fruit Salad with Superfood Boosts",
//     image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop", // Namuna rasm
//     time: "30 Minutes",
//     category: "Healthy",
//     isFavorite: true
//   },
//   {
//     id: 2,
//     title: "Big and Juicy Wagyu Beef Cheeseburger",
//     image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop",
//     time: "30 Minutes",
//     category: "Western",
//     isFavorite: false
//   },
//   {
//     id: 3,
//     title: "Healthy Japanese Fried Rice with Asparagus",
//     image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?q=80&w=400&auto=format&fit=crop",
//     time: "30 Minutes",
//     category: "Healthy",
//     isFavorite: true
//   },
//   {
//     id: 4,
//     title: "Cauliflower Walnut Vegetarian Taco Meat",
//     image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=400&auto=format&fit=crop",
//     time: "30 Minutes",
//     category: "Eastern",
//     isFavorite: false
//   },
//   {
//     id: 5,
//     title: "Rainbow Chicken Salad with Almond Honey Mustard Dressing",
//     image: "https://png.pngtree.com/png-clipart/20240318/original/pngtree-cooked-chicken-png-png-image_14615314.png",
//     time: "30 Minutes",
//     category: "Healthy",
//     isFavorite: true
//   },
//   {
//     id: 6,
//     title: "Barbeque Spicy Sandwiches with Chips",
//     image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400&auto=format&fit=crop",
//     time: "30 Minutes",
//     category: "Snack",
//     isFavorite: false
//   },
//   {
//     id: 7,
//     title: "Firecracker Vegan Lettuce Wraps - Spicy!",
//     image: "https://t4.ftcdn.net/jpg/07/85/81/29/360_F_785812920_AjHCpkpXSCV5HHdY2dcQlios2DvOZJOR.jpg",
//     time: "30 Minutes",
//     category: "Seafood", // Rasmda shunday yozilgan
//     isFavorite: false
//   },
//   {
//     id: 8,
//     title: "Chicken Ramen Soup with Mushroom",
//     image: "https://as1.ftcdn.net/jpg/08/46/97/82/1000_F_846978299_SH842UjAB4IiYYzcVKscgle6d6QxRPsh.jpg",
//     time: "30 Minutes",
//     category: "Japanese",
//     isFavorite: true
//   }
// ];

// const Blog = () => {
//   // Boshlang'ich holatda statik ma'lumotlarni yuklaymiz
//   const [recipes, setRecipes] = useState(initialRecipes);
//   const [loading, setLoading] = useState(false); // Statik ma'lumot uchun yuklanish shart emas

//   // --- FIREBASE'DAN MA'LUMOT OLISH (AGAR KERAK BOLSA) ---
//   /*
//   useEffect(() => {
//     const fetchRecipes = async () => {
//       try {
//         setLoading(true);
//         const querySnapshot = await getDocs(collection(db, "recipes"));
//         if (!querySnapshot.empty) {
//           const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//           setRecipes(data); // Firebase'dan ma'lumot kelsa, statik ma'lumotni almashtiramiz
//         }
//       } catch (error) {
//         console.error("Firebase xatolik:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchRecipes();
//   }, []);
//   */

//   // --- STYLES (Inline CSS) ---
//   const s = {
//     container: {
//       maxWidth: '1200px',
//       margin: '0 auto',
//       padding: '50px 20px',
//       fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
//       color: '#000',
//     },
//     header: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'flex-start',
//       marginBottom: '50px',
//       flexWrap: 'wrap',
//       gap: '20px'
//     },
//     title: {
//       fontSize: '38px',
//       fontWeight: '700',
//       lineHeight: '1.2',
//       margin: '0',
//       maxWidth: '480px',
//       letterSpacing: '-1px'
//     },
//     desc: {
//       fontSize: '14px',
//       color: '#666',
//       lineHeight: '1.6',
//       maxWidth: '380px',
//       margin: '10px 0 0 0'
//     },
//     grid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(4, 1fr)', // 4 ta ustun
//       gap: '30px',
//     },
//     card: {
//       textDecoration: 'none',
//       color: 'inherit',
//     },
//     imgWrapper: {
//       position: 'relative',
//       borderRadius: '24px',
//       overflow: 'hidden',
//       aspectRatio: '4 / 3',
//       marginBottom: '15px',
//       backgroundColor: '#f3f3f3'
//     },
//     image: {
//       width: '100%',
//       height: '100%',
//       objectFit: 'cover',
//     },
//     heartBtn: {
//       position: 'absolute',
//       top: '15px',
//       right: '15px',
//       width: '35px',
//       height: '35px',
//       backgroundColor: '#fff',
//       borderRadius: '50%',
//       border: 'none',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
//       cursor: 'pointer'
//     },
//     recipeTitle: {
//       fontSize: '17px',
//       fontWeight: '600',
//       margin: '0 0 12px 0',
//       lineHeight: '1.4',
//       // Ikki qatordan oshsa "..." qilish
//       display: '-webkit-box',
//       WebkitLineClamp: '2',
//       WebkitBoxOrient: 'vertical',
//       overflow: 'hidden',
//       height: '48px'
//     },
//     meta: {
//       display: 'flex',
//       gap: '15px',
//       fontSize: '13px',
//       fontWeight: '500',
//       color: '#666',
//     },
//     iconWrap: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px'
//     }
//   };

//   // Mobil qurilmalar uchun gridni moslashtirish (Media query o'rniga oddiy JS)
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   let gridColumns = 'repeat(4, 1fr)';
//   if (screenWidth < 1024) gridColumns = 'repeat(2, 1fr)';
//   if (screenWidth < 600) gridColumns = '1fr';

//   const dynamicGridStyle = { ...s.grid, gridTemplateColumns: gridColumns };

//   if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Yuklanmoqda...</div>;

//   return (
//     <div style={s.container}>
//       {/* Header Section */}
//       <div style={s.header}>
//         <h1 style={s.title}>Try this delicious recipe to make your day</h1>
//         <p style={s.desc}>
//           Lorem ipsum dolor sit amet, consectetupisicing elit, sed do eiusmod tempor 
//           incididunt ut labore et dolore magna aliquat enim ad minim
//         </p>
//       </div>

//       {/* Grid Section */}
//       <div style={dynamicGridStyle}>
//         {recipes.map((recipe) => (
//           <div key={recipe.id} style={s.card}>
//             <div style={s.imgWrapper}>
//               {/* Rasmlar Unsplash'dan namuna sifatida olindi */}
//               <img src={recipe.image} alt={recipe.title} style={s.image} />
//               <button style={s.heartBtn}>
//                 {/* Yurakcha icon (Rasmga mos oq/kulrang) */}
//                 <svg width="18" height="18" viewBox="0 0 24 24" fill={recipe.isFavorite ? "#ff4d4d" : "none"} stroke={recipe.isFavorite ? "#ff4d4d" : "#ccc"} strokeWidth="2.5">
//                   <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
//                 </svg>
//               </button>
//             </div>

//             <h3 style={s.recipeTitle}>{recipe.title}</h3>
            
//             <div style={s.meta}>
//               {/* Vaqt icon */}
//               <div style={s.iconWrap}>
//                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
//                 </svg>
//                 {recipe.time}
//               </div>
//               {/* Kategoriya icon */}
//               <div style={s.iconWrap}>
//                 <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
//                   <line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
//                 </svg>
//                 {recipe.category}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Blog;






import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const initialRecipes = [
   {
    id: 1,
    title: "Mixed Tropical Fruit Salad with Superfood Boosts",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop", // Namuna rasm
    time: "30 Minutes",
    category: "Healthy",
    isFavorite: true
  },
  {
    id: 2,
    title: "Big and Juicy Wagyu Beef Cheeseburger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop",
    time: "30 Minutes",
    category: "Western",
    isFavorite: false
  },
  {
    id: 3,
    title: "Healthy Japanese Fried Rice with Asparagus",
    image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?q=80&w=400&auto=format&fit=crop",
    time: "30 Minutes",
    category: "Healthy",
    isFavorite: true
  },
  {
    id: 4,
    title: "Cauliflower Walnut Vegetarian Taco Meat",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=400&auto=format&fit=crop",
    time: "30 Minutes",
    category: "Eastern",
    isFavorite: false
  },
  {
    id: 5,
    title: "Rainbow Chicken Salad with Almond Honey Mustard Dressing",
    image: "https://png.pngtree.com/png-clipart/20240318/original/pngtree-cooked-chicken-png-png-image_14615314.png",
    time: "30 Minutes",
    category: "Healthy",
    isFavorite: true
  },
  {
    id: 6,
    title: "Barbeque Spicy Sandwiches with Chips",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400&auto=format&fit=crop",
    time: "30 Minutes",
    category: "Snack",
    isFavorite: false
  },
  {
    id: 7,
    title: "Firecracker Vegan Lettuce Wraps - Spicy!",
    image: "https://t4.ftcdn.net/jpg/07/85/81/29/360_F_785812920_AjHCpkpXSCV5HHdY2dcQlios2DvOZJOR.jpg",
    time: "30 Minutes",
    category: "Seafood", // Rasmda shunday yozilgan
    isFavorite: false
  },
  {
    id: 8,
    title: "Chicken Ramen Soup with Mushroom",
    image: "https://as1.ftcdn.net/jpg/08/46/97/82/1000_F_846978299_SH842UjAB4IiYYzcVKscgle6d6QxRPsh.jpg",
    time: "30 Minutes",
    category: "Japanese",
    isFavorite: true
  }
];

const Blog = () => {
  const [recipes] = useState(initialRecipes);
  const navigate = useNavigate();

  const s = {
    // ... sizdagi mavjud stillar (container, header, grid va h.k.)
    container: { maxWidth: '1200px', margin: '0 auto', padding: '50px 20px', fontFamily: '"Helvetica Neue", Arial, sans-serif' },
    header: { display: 'flex', justifyContent: 'space-between', marginBottom: '50px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px' },
    card: { cursor: 'pointer' }, // Bosish mumkinligini bildiradi
    navLink: { textDecoration: 'none', color: '#000', margin: '0 15px', fontWeight: '500' }
  };

  return (
    <div style={s.container}>
      {/* HEADER - Linklar qo'shildi */}
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '30px', borderBottom: '1px solid #eee', marginBottom: '30px' }}>
        <h2 style={{fontWeight: '900'}}>Foodieland<span style={{color: 'orange'}}>.</span></h2>
        <nav>
          <Link to="/" style={s.navLink}>Home</Link>
          <Link to="/recipes" style={s.navLink}>Recipes</Link>
          <Link to="/blog" style={s.navLink}>Blog</Link>
          <Link to="/contact" style={s.navLink}>Contact</Link>
          <Link to="/about" style={s.navLink}>About us</Link>
        </nav>
      </div>

      <div style={s.header}>
        <h1 style={{fontSize: '38px', fontWeight: '700', maxWidth: '480px'}}>Try this delicious recipe to make your day</h1>
        <p style={{fontSize: '14px', color: '#666', maxWidth: '380px'}}>Lorem ipsum dolor sit amet...</p>
      </div>

      <div style={s.grid}>
        {recipes.map((recipe) => (
          <div 
            key={recipe.id} 
            style={s.card} 
            onClick={() => navigate('/about')} // Qaysi birini bossa ham Aboutga o'tadi
          >
            <div style={{ borderRadius: '24px', overflow: 'hidden', aspectRatio: '4/3', marginBottom: '15px', position: 'relative' }}>
              <img src={recipe.image} alt={recipe.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h3 style={{ fontSize: '17px', fontWeight: '600', height: '48px', overflow: 'hidden' }}>{recipe.title}</h3>
            <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: '#666' }}>
              <span>⏱ {recipe.time}</span>
              <span>🍴 {recipe.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Blog;