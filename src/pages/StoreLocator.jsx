export default function StoreLocator() {
  return (
    <div className="store-locator-page">
      {/* 🔥 CSS INSIDE SAME FILE */}
      <style>{`
        .store-locator-page {
          font-family: "Helvetica Neue", Arial, sans-serif;
          color: #111;
        }

        /* HERO */
        .store-hero {
          background: #f6f6f6;
          padding: 90px 20px;
          text-align: center;
        }

        .store-hero h1 {
          font-size: 44px;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        .store-hero p {
          color: #555;
          font-size: 16px;
        }

        /* CONTENT */
        .store-content {
          max-width: 1100px;
          margin: auto;
          padding: 70px 20px;
        }

        .store-search {
          text-align: center;
          margin-bottom: 50px;
        }

        .store-search input {
          width: 100%;
          max-width: 420px;
          padding: 14px;
          font-size: 15px;
          border: 1px solid #ccc;
          outline: none;
        }

        /* STORE LIST */
        .store-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }

        .store-card {
          border: 1px solid #eaeaea;
          padding: 22px;
          background: #fff;
        }

        .store-card h3 {
          font-size: 18px;
          margin-bottom: 6px;
        }

        .store-card p {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
        }

        .store-card span {
          display: block;
          margin-top: 10px;
          font-size: 13px;
          color: #111;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .store-hero h1 {
            font-size: 32px;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="store-hero">
        <h1>Store Locator</h1>
        <p>Find a MyFashion store near you</p>
      </section>

      {/* CONTENT */}
      <section className="store-content">
        {/* SEARCH */}
        <div className="store-search">
          <input
            type="text"
            placeholder="Enter city or state"
          />
        </div>

        {/* STORE LIST */}
        <div className="store-grid">
          <div className="store-card">
            <h3>Delhi – Select Citywalk</h3>
            <p>
              Ground Floor, Select Citywalk Mall<br />
              Saket, New Delhi
            </p>
            <span>Mon–Sun | 11 AM – 9 PM</span>
          </div>

          <div className="store-card">
            <h3>Mumbai – Palladium</h3>
            <p>
              Phoenix Palladium Mall<br />
              Lower Parel, Mumbai
            </p>
            <span>Mon–Sun | 11 AM – 10 PM</span>
          </div>

          <div className="store-card">
            <h3>Bangalore – Orion Mall</h3>
            <p>
              Orion Mall, Rajajinagar<br />
              Bengaluru
            </p>
            <span>Mon–Sun | 11 AM – 9:30 PM</span>
          </div>

          <div className="store-card">
            <h3>Jaipur – World Trade Park</h3>
            <p>
              World Trade Park Mall<br />
              Malviya Nagar, Jaipur
            </p>
            <span>Mon–Sun | 11 AM – 9 PM</span>
          </div>
        </div>
      </section>
    </div>
  );
}
