import React from "react";
import { Link } from "react-router-dom"; // 👈 import Link
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left: Company Info */}
        <div className="footer-box">
          <h3>Company</h3>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/store-locator">Store Locator</Link>
        </div>

        {/* Middle: Help */}
        <div className="footer-box">
          <h3>Help</h3>
          <Link to="/faq">FAQ</Link>
          <Link to="/shipping">Shipping</Link>
          <Link to="/returns">Returns</Link>
          <Link to="/support">Support</Link>
        </div>

        {/* Right: Social */}
        <div className="footer-box">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </div>
        </div>

      </div>

      <div className="footer-copy">
        © {new Date().getFullYear()} MyFashion. All Rights Reserved.
      </div>
    </footer>
  );
}
