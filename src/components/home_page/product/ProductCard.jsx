// src/components/ProductCard.jsx
import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="card-img-wrap">
        <img src={product.image} alt={product.title} className="card-img" />
        <div className="badge">{product.badge}</div>
        <button className="wish" title="Add to wishlist">♡</button>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="metal">{product.metal}</span>
          <span className="price">{product.currency} ${product.price}</span>
        </div>
        <h3 className="card-title">{product.title}</h3>
        <p className="card-sub">Solitaire Diamond Engagement Ring classical Rose Gold model</p>
      </div>
    </div>
  );
}
