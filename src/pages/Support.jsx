export default function Support() {
  return (
    <div className="support-page">
      {/* 🔥 CSS INSIDE SAME FILE */}
      <style>{`
        .support-page {
          max-width: 1100px;
          margin: auto;
          padding: 80px 20px;
          font-family: "Helvetica Neue", Arial, sans-serif;
          color: #111;
        }

        .support-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .support-header h1 {
          font-size: 38px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .support-header p {
          color: #555;
          font-size: 15px;
          margin-top: 10px;
        }

        .support-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .support-card {
          border: 1px solid #eaeaea;
          padding: 30px;
          border-radius: 6px;
          background: #fafafa;
          transition: all 0.3s ease;
        }

        .support-card:hover {
          background: #f5f5f5;
          transform: translateY(-4px);
        }

        .support-card h3 {
          font-size: 18px;
          margin-bottom: 12px;
          font-weight: 500;
        }

        .support-card p {
          font-size: 14px;
          color: #555;
          line-height: 1.7;
        }

        .support-highlight {
          margin-top: 50px;
          text-align: center;
          padding: 35px;
          border: 1px solid #ddd;
          background: #f3f3f3;
        }

        .support-highlight h4 {
          font-size: 20px;
          margin-bottom: 10px;
        }

        .support-highlight p {
          font-size: 14px;
          color: #555;
        }

        .support-highlight span {
          display: block;
          margin-top: 8px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        @media (max-width: 900px) {
          .support-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .support-grid {
            grid-template-columns: 1fr;
          }

          .support-header h1 {
            font-size: 30px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="support-header">
        <h1>Customer Support</h1>
        <p>We’re here to help you with anything you need</p>
      </div>

      {/* SUPPORT OPTIONS */}
      <div className="support-grid">
        <div className="support-card">
          <h3>Order Assistance</h3>
          <p>
            Need help with placing an order, tracking shipments, or order
            status updates? Our team is ready to assist you.
          </p>
        </div>

        <div className="support-card">
          <h3>Returns & Exchanges</h3>
          <p>
            Questions about returns, exchanges, or refunds? Visit our Returns
            page or contact us directly.
          </p>
        </div>

        <div className="support-card">
          <h3>Product Queries</h3>
          <p>
            Get detailed information about sizing, fabric, care instructions,
            and availability before making a purchase.
          </p>
        </div>

        <div className="support-card">
          <h3>Payment & Billing</h3>
          <p>
            Facing issues with payments, refunds, or invoices? We’ll help
            resolve it quickly and securely.
          </p>
        </div>

        <div className="support-card">
          <h3>Account Help</h3>
          <p>
            Assistance with login issues, password resets, or managing your
            account details.
          </p>
        </div>

        <div className="support-card">
          <h3>Store & Delivery</h3>
          <p>
            Queries related to store locations, delivery timelines, or service
            availability in your area.
          </p>
        </div>
      </div>

      {/* CONTACT INFO */}
      <div className="support-highlight">
        <h4>Contact Our Support Team</h4>
        <p>
          Reach out to us for personalized assistance and quick resolutions.
        </p>
        <span>Email: support@myfashion.com</span>
        <span>Working Hours: Mon – Sat | 10 AM – 7 PM</span>
      </div>
    </div>
  );
}
