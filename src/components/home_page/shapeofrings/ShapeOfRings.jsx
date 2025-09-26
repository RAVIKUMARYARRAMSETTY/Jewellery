// src/components/ShapeOfRings.jsx
import React from "react";
import "./ShapeOfRings.css";
import shape1 from "../../../assets/ring_shape_image1.png";
import shape2 from "../../../assets/ring_shape_image2.png";
import shape3 from "../../../assets/ring_shape_image3.png";
import shape4 from "../../../assets/ring_shape_image4.png";
import shape5 from "../../../assets/ring_shape_image5.png";
import shape6 from "../../../assets/ring_shape_image6.png";
import shape7 from "../../../assets/ring_shape_image7.png";
import shape8 from "../../../assets/ring_shape_image8.png";
import shape9 from "../../../assets/ring_shape_image9.png";
import shape10 from "../../../assets/ring_shape_image10.png";

/**
 * Props:
 *  - shapes: [{ key, imgSrc, alt }]
 *  - onShapeClick: fn(key)
 */
export default function ShapeOfRings({
  shapes = defaultShapes,
  onShapeClick,
}) {
  return (
    <section className="shape-section" aria-labelledby="shapes-heading">
      <div className="title-row">
        <span className="pill">Shop by shape for rings</span>
      </div>

      <div className="shapes-grid" role="list" aria-label="Ring shapes">
        {shapes.map((s) => (
          <button
            key={s.key}
            type="button"
            className="image-only-card"
            aria-label={s.alt ?? s.key}
            role="listitem"
            onClick={() =>
              typeof onShapeClick === "function"
                ? onShapeClick(s.key)
                : console.log("clicked", s.key)
            }
          >
            <img
              src={s.imgSrc}
              alt={s.alt ?? s.key}
              loading="lazy"
              className="shape-img-only"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

/* fallback shapes */
const defaultShapes = [
  { key: "radiant", imgSrc: shape1, alt: "Radiant" },
  { key: "pear", imgSrc: shape2, alt: "Pear" },
  { key: "princess", imgSrc: shape3, alt: "Princess" },
  { key: "asscher", imgSrc: shape4, alt: "Asscher" },
  { key: "heart", imgSrc: shape5, alt: "Heart" },
  { key: "round", imgSrc: shape6, alt: "Round" },
  { key: "emerald", imgSrc: shape7, alt: "Emerald" },
  { key: "oval", imgSrc: shape8, alt: "Oval" },
  { key: "cushion", imgSrc: shape9, alt: "Cushion" },
  { key: "marquise", imgSrc: shape10, alt: "Marquise" },
];
