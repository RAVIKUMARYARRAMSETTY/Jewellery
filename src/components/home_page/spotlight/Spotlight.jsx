import React, { useEffect, useState } from "react";
import "./Spotlight.css";
import hero1 from "../../../assets/spot_pic1.png"; // Verify the image path
import avatar1 from "../../../assets/avatar_image.png"; // Verify the image path
import hero2 from "../../../assets/spot_pic1.png";
import hero3 from "../../../assets/spot_pic1.png";

const SAMPLE_CARDS = [
  {
    id: 1,
    authorName: "Sophie lee",
    title: "How Technology is Shaping Our World",
    avatar: avatar1,
    hero: hero1,
    excerpt: "Technology is revolutionizing every aspect of our lives.",
    date: "19 Jan 2002",
    link: "#",
  },
  {
    id: 2,
    authorName: "Sophie lee",
    title: "Another Article",
    avatar: avatar1,
    hero: hero2,
    excerpt: "Short excerpt text.",
    date: "20 Jan 2002",
    link: "#",
  },
  {
    id: 3,
    authorName: "Sophie lee",
    title: "Third Article",
    avatar: avatar1,
    hero: hero3,
    excerpt: "Short excerpt text.",
    date: "21 Jan 2002",
    link: "#",
  },
];

export default function Spotlight({ initialData = SAMPLE_CARDS, fetchUrl = null }) {
  const [cards, setCards] = useState(initialData || []);

  useEffect(() => {
    if (!fetchUrl) return;
    let isMounted = true;
    fetch(fetchUrl)
      .then((r) => r.json())
      .then((data) => {
        if (isMounted && Array.isArray(data)) setCards(data);
      })
      .catch((err) => console.warn("Failed to fetch spotlight data:", err));
    return () => { isMounted = false; };
  }, [fetchUrl]);

  console.log("Hero Images:", hero1, hero2, hero3); // Debugging step to check imports

  return (
    <section className="spotlight-section" aria-labelledby="spotlight-heading">
      <div className="spotlight-header">
        <span className="pill">Spot light</span>
        <p id="spotlight-heading" className="spot-desc">
          Stay ahead in the digital age with insights on how technology is reshaping industries, enhancing our daily lives, and driving future innovations.
        </p>
      </div>

      <div className="spot-cards" role="list" aria-label="Spotlight articles">
        {cards.map((c) => (
          <article key={c.id} className="spot-card" role="listitem" tabIndex={0}
                   onKeyDown={(e) => { if (e.key === "Enter" && c.link) window.location.href = c.link; }}
                   onClick={() => c.link && (window.location.href = c.link)}
                   aria-label={c.title}>
            <div className="card-hero" style={{ backgroundImage: `url(${c.hero})` }} aria-hidden="true" />
            <div className="card-content">
              <div className="avatar-wrap">
                <img className="avatar" src={c.avatar} alt={`${c.authorName} avatar`} loading="lazy" />
                <div className="author-name">{c.authorName}</div>
              </div>

              <div className="title-row">
                <h3 className="card-title">{c.title}</h3>
                <a className="title-link" href={c.link || "#"} aria-label="Open article">↗</a>
              </div>

              <p className="excerpt">{c.excerpt}</p>
              <div className="card-footer">
                <span className="date">{c.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="spot-action">
        <a className="blogs-link" href="#">Go to Blogs Page &gt;&gt;</a>
      </div>
    </section>
  );
}