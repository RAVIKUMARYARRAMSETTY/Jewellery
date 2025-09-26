// src/components/CategoryPage.jsx
import React, { useMemo, useState } from "react";
import "../product/products.css";
import Filters from "./Filters";
import ProductGrid from "../product/ProductGrid";

export default function CategoryPage({ products = [] }) {
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState("All");
  const [shape, setShape] = useState("All");
  const [gemstone, setGemstone] = useState("All");
  const [metal, setMetal] = useState("All");
  const [priceMax, setPriceMax] = useState(2000);

  const options = useMemo(() => {
    const s = new Set(), sh = new Set(), g = new Set(), m = new Set();
    products.forEach(p => { s.add(p.style); sh.add(p.shape); g.add(p.gemstone); m.add(p.metal); });
    return {
      style: ["All", ...Array.from(s)],
      shape: ["All", ...Array.from(sh)],
      gemstone: ["All", ...Array.from(g)],
      metal: ["All", ...Array.from(m)]
    };
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (style !== "All" && p.style !== style) return false;
      if (shape !== "All" && p.shape !== shape) return false;
      if (gemstone !== "All" && p.gemstone !== gemstone) return false;
      if (metal !== "All" && p.metal !== metal) return false;
      if (p.price > priceMax) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!(`${p.title} ${p.badge} ${p.shape} ${p.style}`.toLowerCase()).includes(q)) return false;
      }
      return true;
    });
  }, [products, style, shape, gemstone, metal, priceMax, query]);

  return (
    <div className="category-page">
      <div className="hero-strip">
        <div className="hero-content">
          <h1>Exclusive Engagement Rings with customization</h1>
        </div>
      </div>

      <div className="container">
        <div className="stepper-row">
          <div className="step active">Choose Setting</div>
          <div className="progress"><div className="progress-bar" style={{width: '40%'}} /></div>
          <div className="step">Choose Diamond</div>
          <div className="step">Get Ring</div>
        </div>

        <h2 className="choose-title">CHOOSE SETTING</h2>
        <p className="choose-desc">After applying all the filters that you love and like, you will see a refined list of options that match your preferences.</p>

        <Filters
          options={options}
          query={query} setQuery={setQuery}
          style={style} setStyle={setStyle}
          shape={shape} setShape={setShape}
          gemstone={gemstone} setGemstone={setGemstone}
          metal={metal} setMetal={setMetal}
          priceMax={priceMax} setPriceMax={setPriceMax}
        />

        <div className="results-count">{filtered.length} Results</div>

        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
