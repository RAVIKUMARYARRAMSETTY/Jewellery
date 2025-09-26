// src/components/Header.jsx
import React, { useState } from "react";
import "./header.css";
import { FiSearch } from "react-icons/fi";
import { GoPerson } from "react-icons/go";
import { LuHeart } from "react-icons/lu";
import { BiShoppingBag } from "react-icons/bi";

export default function Header({ selectedCategory, onSelectCategory }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const categories = [
    "ENGAGEMENT",
    "WEDDING",
    "JEWELLERY",
    "DIAMONDS",
    "GEMSTONE",
    "GIFTS",
    "ABOUT",
  ];

  return (
    <header className="site-header">
      <div className="announcement">Free Shipping and 30-Days Free Return</div>

      <div className="top-row">
        <div className="left-group">
          <div className="brand-mark" aria-hidden>
            <svg viewBox="0 0 24 24" width="36" height="36" role="img" focusable="false">
              <path d="M3 21L12 3L21 21H3Z" fill="#111" />
            </svg>
          </div>

          <nav className="small-links" aria-label="Top links">
            <a href="#">Visit Us</a>
            <a href="#">Contact</a>
            <a href="#">Journal</a>
          </nav>
        </div>

        <div className="brand-center" aria-label="Site title">
          ARRA JEWELS
        </div>

        <div className="right-group">
          <button className="icon-btn" aria-label="Search">
            <FiSearch />
          </button>
          <button className="icon-btn" aria-label="Wishlist">
            <LuHeart />
          </button>
          <button className="icon-btn" aria-label="Cart">
            <BiShoppingBag />
          </button>
          <button className="icon-btn user-btn" aria-label="Account">
            <GoPerson />
          </button>

          <button
            className="hamburger"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>
      </div>

      <nav className="category-nav" aria-label="Primary categories">
        <ul className={`cat-list ${mobileOpen ? "open" : ""}`}>
          {categories.map((c) => (
            <li key={c}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  // notify parent of selection
                  if (onSelectCategory) onSelectCategory(c);
                  // close mobile nav on selection
                  setMobileOpen(false);
                }}
                className={selectedCategory === c ? "active-cat" : ""}
              >
                {c}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}


// import React, { useState } from "react";
// import "./header.css";
// import { FiSearch } from "react-icons/fi";
// import { GoPerson } from "react-icons/go";
// import { LuHeart } from "react-icons/lu";
// import { BiShoppingBag } from "react-icons/bi";
// export default function Header() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const categories = [
//     "ENGAGEMENT",
//     "WEDDING",
//     "JEWELLERY",
//     "DIAMONDS",
//     "GEMSTONE",
//     "GIFTS",
//     "ABOUT",
//   ];

//   return (
//     <header className="site-header">
//       {/* announcement */}
//       <div className="announcement">Free Shipping and 30-Days Free Return</div>

//       {/* top row */}
//       <div className="top-row">
//         <div className="left-group">
//           <div className="brand-mark" aria-hidden>
//             {/* simple SVG mark */}
//             <svg viewBox="0 0 24 24" width="36" height="36" role="img" focusable="false">
//               <path d="M3 21L12 3L21 21H3Z" fill="#111" />
//             </svg>
//           </div>

//           <nav className="small-links" aria-label="Top links">
//             <a href="#">Visit Us</a>
//             <a href="#">Contact</a>
//             <a href="#">Journal</a>
//           </nav>
//         </div>

//         {/* centered brand */}
//         <div className="brand-center" aria-label="Site title">
//           ARRA JEWELS
//         </div>
        
//         {/* right icons */}
//         <div className="right-group">
//           <button className="icon-btn" aria-label="Search">
//             <FiSearch />
//           </button>
//           <button className="icon-btn" aria-label="Wishlist">
//             <LuHeart />
//           </button>
//           <button className="icon-btn" aria-label="Cart">
//             <BiShoppingBag />
//           </button>
//           <button className="icon-btn user-btn" aria-label="Account">
//             <GoPerson />
//           </button>

//           {/* hamburger for mobile */}
//           <button
//             className="hamburger"
//             aria-label="Open menu"
//             aria-expanded={mobileOpen}
//             onClick={() => setMobileOpen(!mobileOpen)}
//           >
//             <span className="hamburger-bar" />
//             <span className="hamburger-bar" />
//             <span className="hamburger-bar" />
//           </button>
//         </div>
//       </div>

//       {/* category nav */}
//       <nav className="category-nav" aria-label="Primary categories">
//         <ul className={`cat-list ${mobileOpen ? "open" : ""}`}>
//           {categories.map((c) => (
//             <li key={c}>
//               <a href="#">{c}</a>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </header>
//   );
// }
