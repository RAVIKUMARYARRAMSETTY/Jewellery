import React, { useEffect, useRef, useState } from "react";
import "./gift-carousel.css";
import gift1 from "../../../assets/gift_jewellery_image_1.png";
import gift2 from "../../../assets/gift_jewellery_image_2.png";
import gift3 from "../../../assets/gift_jewellery_image_3.png";
import gift4 from "../../../assets/gift_jewellery_image_4.png";
import gift5 from "../../../assets/gift_jewellery_image_5.png";
/**
 * GiftCarousel
 * - images: array of image paths in public/images/
 * - autoplay: boolean to auto advance
 * - interval: ms
 */
export default function GiftCarousel({
  images = [
    gift1,
    gift2,
    gift3,
    gift4,
    gift5,
  ],
  autoplay = true,
  interval = 4000,
}) {
  const [index, setIndex] = useState(Math.floor(images.length / 2)); // center at middle by default
  const timerRef = useRef(null);

  useEffect(() => {
    if (!autoplay) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(timerRef.current);
  }, [autoplay, interval, images.length]);

  const goPrev = () => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  };
  const goNext = () => {
    setIndex((i) => (i + 1) % images.length);
  };

  // compute visible window: we'll render all but transform them
  return (
    <section className="gift-carousel" aria-labelledby="gift-heading">
      <div className="gift-subtitle-pill">For every need and day</div>

      <div className="carousel-wrap" role="region" aria-roledescription="carousel" aria-label="Gift jewellery carousel">
        <button className="carousel-arrow left" onClick={goPrev} aria-label="Previous">
          ‹
        </button>

        <div className="carousel-stage">
          {images.map((src, i) => {
            // compute relative position centered at index
            const diff = (i - index + images.length) % images.length;
            // normalize diff to -floor(n/2)...+floor(n/2)
            const half = Math.floor(images.length / 2);
            const rel = diff > half ? diff - images.length : diff;

            // compute styles based on rel: 0 -> center, ±1 -> near, ±2 -> far, etc.
            const absRel = Math.abs(rel);
            const z = images.length - absRel; // higher z for center
            const transform =
              rel === 0
                ? "translateX(0) scale(1)"
                : `translateX(${rel * 36}%) rotate(${rel * 8}deg) scale(${1 - Math.min(absRel * 0.08, 0.24)})`;

            const opacity = absRel > 3 ? 0 : 1 - absRel * 0.15;
            const pointer = rel === 0 ? "auto" : "none";

            return (
              <figure
                key={i}
                className={`carousel-card ${rel === 0 ? "is-center" : ""} pos-${rel}`}
                style={{
                  transform,
                  zIndex: z,
                  opacity,
                  pointerEvents: pointer,
                }}
                aria-hidden={rel !== 0}
              >
                <img src={src} alt={`Gift ${i + 1}`} className="card-img" loading="lazy" />
              </figure>
            );
          })}
        </div>

        <button className="carousel-arrow right" onClick={goNext} aria-label="Next">
          ›
        </button>
      </div>

      <a href="/collections/gift-jewellery" className="gift-caption" id="gift-heading">
        <span>Gift Jewellery</span>
        <svg className="caption-arrow" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 5l6 7-6 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </section>
  );
}
GiftCarousel.jsx
