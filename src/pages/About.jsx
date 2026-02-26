import React from "react";
import "./About.css"; // CSS file for styling

export default function About() {
  return (
    <div className="about-page">
      {/* Banner */}
      <div className="about-banner">
        <h1>About Pink Beauty</h1>
      </div>

      {/* Content */}
      <div className="about-content">
        {/* Our Story */}
        <div className="about-section">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              Pink Beauty is a homegrown beauty and lifestyle brand that
              prioritizes quality, sustainability, and empowering customers.
              We believe in providing products that enhance your daily
              routine while keeping it simple, affordable, and stylish.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div className="about-section reverse">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              Our mission is to make beauty accessible and enjoyable for
              everyone. We focus on creating products that are cruelty-free,
              safe, and effective. Our team listens to customer feedback and
              continuously improves to meet your needs.
            </p>
          </div>
        </div>

        {/* Founder */}
        <div className="about-section">
          <div className="about-text">
            <h2>Our Founder</h2>
            <p>
              Amisha Chauhan founded Pink Beauty with a vision to empower
              individuals through simple and quality beauty solutions. With a
              keen eye for aesthetics and customer satisfaction, she has built
              a brand loved by thousands.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
