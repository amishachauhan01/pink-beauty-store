import "./Careers.css";

export default function Careers() {
  return (
    <div className="careers-page">
      {/* HERO */}
      <section className="careers-hero">
        <h1>Careers at Pink Beauty Store</h1>
        <p>Build a fashion-forward future with us ✨</p>
      </section>

      {/* WHY JOIN US */}
      <section className="careers-section">
        <h2>Why Work With Us</h2>
        <p>
          At Pink Beauty Store, we believe fashion is more than trends —
          it’s expression, confidence, and creativity.
        </p>

        <div className="perks">
          <div>💖 Creative Work Culture</div>
          <div>🚀 Fast Growing Brand</div>
          <div>👗 Employee Discounts</div>
          <div>🌸 Women-Led Team</div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="careers-section gray">
        <h2>Open Positions</h2>

        <div className="job-card">
          <h3>Fashion Designer</h3>
          <p>Location: Delhi / Remote</p>
          <span>Full Time</span>
        </div>

        <div className="job-card">
          <h3>Social Media Manager</h3>
          <p>Location: Remote</p>
          <span>Full Time</span>
        </div>

        <div className="job-card">
          <h3>E-commerce Executive</h3>
          <p>Location: Mumbai</p>
          <span>Full Time</span>
        </div>
      </section>

      {/* CULTURE */}
      <section className="careers-section">
        <h2>Our Culture</h2>
        <p>
          We’re bold, inclusive, trend-driven and obsessed with quality.
          Our team celebrates creativity and individuality.
        </p>
      </section>

      {/* APPLY */}
      <section className="careers-cta">
        <h2>Ready to Join Us?</h2>
        <p>Email your resume to</p>
        <a href="mailto:careers@pinkbeautystore.com">
          careers@pinkbeautystore.com
        </a>
      </section>
    </div>
  );
}
