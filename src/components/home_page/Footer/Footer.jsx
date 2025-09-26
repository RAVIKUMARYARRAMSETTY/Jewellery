// src/components/Footer/Footer.jsx
import React from "react";
import "./Footer.css";

export default function Footer({ logoSrc }) {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-top">
        <div className="footer-logo">
          {logoSrc ? <img src={logoSrc} alt="logo" /> : <div className="logo-fallback">A</div>}
          <div className="brand-name">ARRA JEWELS</div>
        </div>
      </div>

      <div className="footer-nav-area">
        <div className="footer-nav">
          <div className="nav-col">
            <h4>About</h4>
            <ul>
              <li><a href="#">Who we are</a></li>
              <li><a href="#">Our mission</a></li>
              <li><a href="#">Review</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div className="nav-col">
            <h4>Learn</h4>
            <ul>
              <li><a href="#">4C's of diamond</a></li>
              <li><a href="#">Crown Diamond Guide</a></li>
              <li><a href="#">Grown Gemstone Guide</a></li>
              <li><a href="#">Find your ring size</a></li>
              <li><a href="#">Guide</a></li>
            </ul>
          </div>

          <div className="nav-col">
            <h4>Care</h4>
            <ul>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Lifetime guarantee</a></li>
              <li><a href="#">Ring resizing</a></li>
            </ul>
          </div>

          <div className="nav-col">
            <h4>Category</h4>
            <ul>
              <li><a href="#">Engagement Rings</a></li>
              <li><a href="#">Wedding Rings</a></li>
              <li><a href="#">Earrings</a></li>
              <li><a href="#">Bracelett</a></li>
              <li><a href="#">Pendants</a></li>
            </ul>
          </div>

          <div className="nav-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="#">Live chat</a></li>
              <li><a href="mailto:help@arrajewels.com">help@arrajewels.com</a></li>
              <li><a href="#">1-99379-029900</a></li>
              <li><a href="#">Shop place</a></li>
            </ul>
          </div>

          <div className="nav-col">
            <h4>Socials</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Whatsapp</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <hr className="footer-sep" />
        <div className="copyright">Copy Rights 2021</div>
      </div>
    </footer>
  );
}
