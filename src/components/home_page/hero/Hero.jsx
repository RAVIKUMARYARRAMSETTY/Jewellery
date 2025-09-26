import React, { useEffect, useRef, useState } from "react";
import "./hero.css";
import hero_page_pic from "../../../assets/hero_page_pic.png";
import hero_page_pic2 from "../../../assets/hero_page_pic2.png";

/*
  Put your images in public/images/ e.g.:
    public/images/hero1.jpg
    public/images/hero2.jpg
    public/images/hero3.jpg
*/

const slides = [
  {
    id: 1,
    image: hero_page_pic,
    title: "Diamond Rings",
    subtitle: "Specially Crafted for style and elegant",
  },
  {
    id: 2,
    image: hero_page_pic2,
    title: "Wedding Bands",
    subtitle: "Celebrate love with timeless designs",
  },

];

export default function Hero({ autoplay = true, interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const heroRef = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goTo = (i) => setIndex(i);

  // autoplay behavior
  useEffect(() => {
    if (!autoplay) return;
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearTimeout(timeoutRef.current);
  }, [index, autoplay, interval]);

  // pause on hover
  useEffect(() => {
    const node = heroRef.current;
    if (!node || !autoplay) return;

    const onEnter = () => clearTimeout(timeoutRef.current);
    const onLeave = () => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length);
      }, interval);
    };

    node.addEventListener("mouseenter", onEnter);
    node.addEventListener("mouseleave", onLeave);
    return () => {
      node.removeEventListener("mouseenter", onEnter);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, [autoplay, interval]);

  // keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-roledescription="carousel">
      <div className="hero-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((s) => (
          <div
            key={s.id}
            className="hero-slide"
            role="group"
            aria-label={`${s.title}`}
            style={{ backgroundImage: `url(${s.image})` }}
          >
            <div className="hero-gradient" />
            <div className="hero-content">
              <h2 className="hero-title">{s.title}</h2>
              <div className="hero-underline" />
              <p className="hero-sub">{s.subtitle}</p>

              {/* decorative ring highlight — position relative to overlay */}
              <div className="hero-ring" aria-hidden>
                <div className="hero-ring-inner" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* arrows */}
      <div className="hero-controls">
        <button className="hero-btn" onClick={prev} aria-label="Previous slide">
          <span className="arrow">←</span>
        </button>
        <button className="hero-btn" onClick={next} aria-label="Next slide">
          <span className="arrow">→</span>
        </button>
      </div>

      {/* indicators */}
      <div className="hero-indicators" role="tablist" aria-label="Slide indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  );
}
