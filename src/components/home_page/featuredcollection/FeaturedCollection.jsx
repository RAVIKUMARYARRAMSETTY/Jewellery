
// import React, { useEffect, useRef, useState } from "react";
// import "./FeaturedCollection.css";

// // Example local fallback data (used when no fetchUrl and no initialProducts)
// const DEFAULT_PRODUCTS = [
//   { id: 1, title: "Solitaire Diamond Engagement Ring", subtitle: "classical Rose Gold model", price: "$500 USD", colors: ["#dbeecf","#9fd34a","#f5f5f5"], image: null },
//   { id: 2, title: "Halo Diamond Ring", subtitle: "elegant platinum", price: "$720 USD", colors: ["#fff","#ffd7d7","#cfe8ff"], image: null },
//   { id: 3, title: "Three Stone Ring", subtitle: "vintage style", price: "$610 USD", colors: ["#dbeecf","#cfe8ff","#f5f5f5"], image: null },
//   { id: 4, title: "Bezel Ring", subtitle: "modern minimalist", price: "$420 USD", colors: ["#f5f5f5","#f0e6ff","#dbeecf"], image: null },
// ];

// export default function FeaturedCollection({
//   initialProducts = null, // an array of product objects
//   fetchUrl = null,       // optional endpoint to fetch products from (should return array)
//   showImages = true,     // toggle images on/off
//   cardGap = 16           // px gap between cards (used to calculate scroll)
// }) {
//   const [products, setProducts] = useState(initialProducts ?? DEFAULT_PRODUCTS);
//   const [loading, setLoading] = useState(Boolean(fetchUrl));
//   const [error, setError] = useState(null);
//   const listRef = useRef(null);

//   // track whether we can scroll prev / next (used to enable/disable arrows)
//   const [canPrev, setCanPrev] = useState(false);
//   const [canNext, setCanNext] = useState(false);

//   // Fetch dynamic data if fetchUrl provided
//   useEffect(() => {
//     let mounted = true;
//     if (!fetchUrl) return;
//     setLoading(true);
//     setError(null);

//     fetch(fetchUrl)
//       .then((r) => {
//         if (!r.ok) throw new Error(`Fetch failed: ${r.status}`);
//         return r.json();
//       })
//       .then((data) => {
//         if (!mounted) return;
//         if (Array.isArray(data)) setProducts(data);
//         else setError("Fetched data is not an array");
//       })
//       .catch((err) => {
//         console.error("FeaturedCollection fetch error:", err);
//         if (mounted) setError(String(err));
//       })
//       .finally(() => mounted && setLoading(false));

//     return () => { mounted = false; };
//   }, [fetchUrl]);

//   // update canPrev/canNext on scroll or on resize
//   useEffect(() => {
//     const el = listRef.current;
//     if (!el) return;

//     const check = () => {
//       setCanPrev(el.scrollLeft > 5);
//       setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
//     };

//     check();
//     el.addEventListener("scroll", check);
//     window.addEventListener("resize", check);

//     return () => {
//       el.removeEventListener("scroll", check);
//       window.removeEventListener("resize", check);
//     };
//   }, [products]);

//   // Scroll handler: scroll by one visible card width (approx.)
//   const scrollByCard = (dir = "next") => {
//     const el = listRef.current;
//     if (!el) return;
//     // try to measure first card width
//     const card = el.querySelector(".fc-card");
//     const cardWidth = card ? card.offsetWidth + cardGap : Math.round(el.clientWidth * 0.8);
//     const delta = dir === "next" ? cardWidth : -cardWidth;
//     el.scrollBy({ left: delta, behavior: "smooth" });
//   };

//   // Keyboard support for arrows when list has focus
//   const onListKeyDown = (e) => {
//     if (e.key === "ArrowRight") {
//       e.preventDefault();
//       scrollByCard("next");
//     } else if (e.key === "ArrowLeft") {
//       e.preventDefault();
//       scrollByCard("prev");
//     }
//   };

//   // image fallback handler
//   const handleImageError = (ev) => {
//     // simple fallback: hide broken image and show background color
//     ev.currentTarget.style.display = "none";
//     const wrap = ev.currentTarget.parentElement;
//     if (wrap) wrap.classList.add("fc-image-missing");
//   };

//   return (
//     <section className="featured-collection" aria-labelledby="featured-title">
//       <div className="fc-header">
//         <div className="title-pill" id="featured-title">Featured Collection</div>

//         <div className="fc-controls">
//           <button className="fc-arrow fc-prev" onClick={() => scrollByCard("prev")} aria-label="Scroll left" disabled={!canPrev}>
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
//               <path d="M15 6l-6 6 6 6" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
//             </svg>
//           </button>

//           <button className="fc-arrow fc-next" onClick={() => scrollByCard("next")} aria-label="Scroll right" disabled={!canNext}>
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
//               <path d="M9 6l6 6-6 6" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
//             </svg>
//           </button>
//         </div>
//       </div>

//       <div className="fc-list-wrapper">
//         {loading && <div className="fc-loading">Loading…</div>}
//         {error && <div className="fc-error">Error: {error}</div>}

//         <ul
//           className="fc-list"
//           ref={listRef}
//           tabIndex={0}
//           onKeyDown={onListKeyDown}
//           aria-label="Featured products"
//         >
//           {products.map((p, idx) => {
//             // normalize product shape: ensure id and title present
//             const id = p.id ?? `p-${idx}`;
//             const title = p.title ?? "Untitled product";
//             // p.image can be a local import (module URL) or remote URL; we render only if showImages true
//             return (
//               <li className="fc-card" key={id}>
//                 <div className="fc-image-wrap" aria-hidden={!showImages}>
//                   {showImages && p.image ? (
//                     <img src={p.image} alt={title} className="fc-image" loading="lazy" onError={handleImageError} />
//                   ) : (
//                     // lightweight placeholder element for layout if images disabled or missing
//                     <div className="fc-image-placeholder" aria-hidden="true">{/* decorative */}</div>
//                   )}

//                   <button className="fc-favorite" aria-pressed="false" title="Add to favorites">
//                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
//                       <path d="M12 21s-7-4.5-9-7a5.5 5.5 0 0 1 0-7c1.8-2.4 5-2.4 7-1.1 1.4 1 1.9 2.8 2 3.1.1-.3.6-2.1 2-3.1 2-1.3 5.2-1.3 7 1.1a5.5 5.5 0 0 1 0 7c-2 2.5-9 7-9 7z" stroke="#fff" strokeWidth="0" fill="rgba(255,255,255,0.85)"/>
//                     </svg>
//                   </button>
//                 </div>

//                 <div className="fc-body">
//                   <div className="fc-swatches" aria-hidden="true">
//                     {(p.colors || []).map((c, i) => (
//                       <span key={i} className={`swatch ${i === 0 ? "active" : ""}`} style={{ backgroundColor: c }} />
//                     ))}
//                   </div>

//                   <h3 className="fc-title">{title}</h3>
//                   <p className="fc-sub">{p.subtitle}</p>

//                   <div className="fc-price">{p.price}</div>
//                 </div>
//               </li>
//             );
//           })}
//         </ul>
//       </div>
//     </section>
//   );
// }
import React, { useRef } from "react";
import "./FeaturedCollection.css";
import ring1 from "../../../assets/Featured_collection_ring_1.png";
import ring2 from "../../../assets/Featured_collection_ring_2.png";
import ring3 from "../../../assets/Featured_collection_ring_3.png";
import ring4 from "../../../assets/Featured_collection_ring_4.png";
const PRODUCTS = [
  {
    id: 1,
    title: "Solitaire Diamond Engagement Ring",
    subtitle: "classical Rose Gold model",
    price: "$ 500 USD",
    colors: ["#dbeecf", "#9fd34a", "#f5f5f5"], // example swatch colors
    image: ring1,
  },
  {
    id: 2,
    title: "Solitaire Diamond Engagement Ring",
    subtitle: "classical Rose Gold model",
    price: "$ 500 USD",
    colors: ["#dbeecf", "#9fd34a", "#f5f5f5"],
    image: ring2,
  },
  {
    id: 3,
    title: "Solitaire Diamond Engagement Ring",
    subtitle: "classical Rose Gold model",
    price: "$ 500 USD",
    colors: ["#dbeecf", "#9fd34a", "#f5f5f5"],
    image: ring3,
  },
  {
    id: 4,
    title: "Solitaire Diamond Engagement Ring",
    subtitle: "classical Rose Gold model",
    price: "$ 500 USD",
    colors: ["#dbeecf", "#9fd34a", "#f5f5f5"],
    image:ring4,
  },
  // add more if needed
];

export default function FeaturedCollection() {
  const listRef = useRef(null);

  const scroll = (dir = "next") => {
    const el = listRef.current;
    if (!el) return;
    // scroll by the visible width (one "page"): approx a single card width plus gap
    const card = el.querySelector(".fc-card");
    const cardWidth = card ? card.offsetWidth + 24 /* gap */ : el.clientWidth * 0.8;
    const delta = dir === "next" ? cardWidth : -cardWidth;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="featured-collection" aria-labelledby="featured-title">
      <div className="fc-header">
        <div className="title-pill" id="featured-title">
          Featured Collection
        </div>

        <div className="fc-controls" aria-hidden="false">
          <button
            className="fc-arrow fc-prev"
            aria-label="scroll left"
            onClick={() => scroll("prev")}
          >
            {/* left arrow */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M15 6l-6 6 6 6" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            className="fc-arrow fc-next"
            aria-label="scroll right"
            onClick={() => scroll("next")}
          >
            {/* right arrow */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M9 6l6 6-6 6" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="fc-list-wrapper">
        <ul className="fc-list" ref={listRef}>
          {PRODUCTS.map((p) => (
            <li className="fc-card" key={p.id}>
              <div className="fc-image-wrap">
                <img src={p.image} alt={p.title} className="fc-image" loading="lazy" />
                <button className="fc-favorite" aria-pressed="false" title="Add to favorites">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M12 21s-7-4.5-9-7a5.5 5.5 0 0 1 0-7c1.8-2.4 5-2.4 7-1.1 1.4 1 1.9 2.8 2 3.1.1-.3.6-2.1 2-3.1 2-1.3 5.2-1.3 7 1.1a5.5 5.5 0 0 1 0 7c-2 2.5-9 7-9 7z" stroke="#fff" strokeWidth="0" fill="rgba(255,255,255,0.85)"/>
                  </svg>
                </button>
              </div>

              <div className="fc-body">
                <div className="fc-swatches">
                  {p.colors.map((c, i) => (
                    <span
                      key={i}
                      className={`swatch ${i === 0 ? "active" : ""}`}
                      style={{ backgroundColor: c }}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <h3 className="fc-title">{p.title}</h3>
                <p className="fc-sub">{p.subtitle}</p>

                <div className="fc-price">{p.price}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
