// src/components/Filters.jsx
import React from "react";

export default function Filters({
  options,
  query, setQuery,
  style, setStyle,
  shape, setShape,
  gemstone, setGemstone,
  metal, setMetal,
  priceMax, setPriceMax
}) {
  return (
    <div className="filters">
      <div className="filter-row">
        <input
          className="search"
          placeholder="Search product, style, shape..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select value={style} onChange={e => setStyle(e.target.value)}>
          {options.style.map(o => <option key={o} value={o}>{o}</option>)}
        </select>

        <select value={shape} onChange={e => setShape(e.target.value)}>
          {options.shape.map(o => <option key={o} value={o}>{o}</option>)}
        </select>

        <select value={gemstone} onChange={e => setGemstone(e.target.value)}>
          {options.gemstone.map(o => <option key={o} value={o}>{o}</option>)}
        </select>

        <select value={metal} onChange={e => setMetal(e.target.value)}>
          {options.metal.map(o => <option key={o} value={o}>{o}</option>)}
        </select>

        <div className="price-filter">
          <label>Max Price: ${priceMax}</label>
          <input type="range" min="100" max="2000" step="10" value={priceMax}
                 onChange={e => setPriceMax(Number(e.target.value))} />
        </div>
      </div>
    </div>
  );
}
