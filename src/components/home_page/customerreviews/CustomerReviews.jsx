// src/components/CustomerReviews.jsx
import React from "react";
import "./CustomerReviews.css";

// Replace these imports with your real image paths
import img1 from "../../../assets/customer_image1.png";
import img2 from "../../../assets/customer_image2.png";
import img3 from "../../../assets/customer_image3.png";

/**
 * Props:
 *  - title: string
 *  - intro: string
 *  - images: [{ src, alt }]
 */
export default function CustomerReviews({
  title = "Customer Reviews",
  intro = "Our jewellery is more than just adornment — it’s a reflection of timeless elegance and trust. Every piece is crafted with care, and every review is a sparkle of love from our valued customers. Discover what makes our jewels truly precious through the voices of those who wear them.",
  images = [
    { src: img1, alt: "Customer wearing jewelry 1" },
    { src: img2, alt: "Customer wearing jewelry 2" },
    { src: img3, alt: "Customer wearing jewelry 3" },
  ],
}) {
  return (
    <section className="customer-section" aria-labelledby="customer-reviews-heading">
      <div className="customer-inner">
        <header className="customer-header">
          <span className="customer-pill" aria-hidden>Customer Reviews</span>
          <h2 id="customer-reviews-heading" className="visually-hidden"></h2>
        </header>

        <p className="customer-intro">{intro}</p>

        <div className="reviews-grid" role="list" aria-label="Customer photos">
          {images.map((img, idx) => (
            <figure key={idx} className="review-card" role="listitem">
              <img
                src={img.src}
                alt={img.alt ?? `Customer photo ${idx + 1}`}
                loading="lazy"
                className="review-img"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
