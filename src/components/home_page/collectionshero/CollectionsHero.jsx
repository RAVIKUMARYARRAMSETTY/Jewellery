import React from "react";
import "./CollectionsHero.css";
import collection_1 from "../../../assets/our_collection_pic_1.png";
import collection_2 from "../../../assets/our_collection_pic_2.png";
import collection_3 from "../../../assets/our_collection_pic_3.png";
import collection_4 from "../../../assets/our_collection_pic_4.png";
import collection_5 from "../../../assets/our_collection_pic_5.png";

/**
 * CollectionsHero
 * Props: none (replace image src paths with your own)
 */
export default function CollectionsHero() {
  return (
    <section className="collections-hero" aria-labelledby="collections-title">
      <div className="title-pill" id="collections-title">
        Explore Our Collections
      </div>

      <div className="hero-grid">
        {/* LEFT - Large hero image (40%) */}
        <figure className="hero-left" aria-labelledby="hero-left-caption">
          <img
            src={collection_1}
            alt="Engagement rings closeup"
            className="hero-img"
            loading="lazy"
          />
          <figcaption id="hero-left-caption" className="card-caption">
            Engagement Rings ↗
          </figcaption>
        </figure>

        {/* RIGHT - 2x2 grid (60%) */}
        <div className="hero-right">
          <figure className="card">
            <img
              src={collection_2}
              alt="Bracelet"
              className="card-img"
              loading="lazy"
            />
            <figcaption className="card-caption small">Bracelet ↗</figcaption>
          </figure>

          <figure className="card">
            <img
              src={collection_3}
              alt="Necklace"
              className="card-img"
              loading="lazy"
            />
            <figcaption className="card-caption small">Necklace ↗</figcaption>
          </figure>

          <figure className="card">
            <img
              src={collection_4}
              alt="Diamonds"
              className="card-img"
              loading="lazy"
            />
            <figcaption className="card-caption small">Diamonds ↗</figcaption>
          </figure>

          <figure className="card">
            <img
              src={collection_5}
              alt="Fine Jewellery"
              className="card-img"
              loading="lazy"
            />
            <figcaption className="card-caption small">Fine Jewellery ↗</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
