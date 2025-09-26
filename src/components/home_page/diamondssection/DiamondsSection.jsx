import React from "react";
import "./diamonds.css";
import dimond1 from "../../../assets/dimond_image_1.png";
import dimond2 from "../../../assets/dimond_image_1.png";

export default function DiamondsSection() {
  return (
    <section className="diamonds-section" aria-labelledby="diamonds-title">
      <h2 id="diamonds-title" className="diamonds-heading">Choose Diamonds</h2>

      <div className="diamonds-row container">
        <a href="/diamonds/lab" className="diamond-tile" aria-label="Lab Grown Diamonds">
          <img
            src={dimond1}
            alt="Model wearing lab grown diamonds"
            className="diamond-image"
            loading="lazy"
          />
          <div className="tile-overlay" aria-hidden="true" />
          <div className="tile-label">
            <span className="label-text">Lab Grown Diamonds</span>
            <svg className="label-arrow" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </a>

        <a href="/diamonds/natural" className="diamond-tile" aria-label="Natural Diamonds">
          <img
            src={dimond2}
            alt="Model wearing natural diamonds"
            className="diamond-image"
            loading="lazy"
          />
          <div className="tile-overlay" aria-hidden="true" />
          <div className="tile-label">
            <span className="label-text">Natural Diamonds</span>
            <svg className="label-arrow" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
}