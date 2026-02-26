export default function Shipping() {
  return (
    <div className="shipping-page">
      {/* 🔥 CSS INSIDE SAME FILE */}
      <style>{`
        .shipping-page {
          max-width: 1000px;
          margin: auto;
          padding: 80px 20px;
          font-family: "Helvetica Neue", Arial, sans-serif;
          color: #111;
        }

        .shipping-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .shipping-header h1 {
          font-size: 40px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .shipping-header p {
          color: #555;
          font-size: 15px;
          margin-top: 10px;
        }

        .shipping-section {
          margin-bottom: 50px;
        }

        .shipping-section h3 {
          font-size: 18px;
          margin-bottom: 12px;
          font-weight: 500;
        }

        .shipping-section p,
        .shipping-section li {
          font-size: 14px;
          color: #555;
          line-height: 1.8;
        }

        .shipping-section ul {
          padding-left: 18px;
          margin-top: 10px;
        }

        .shipping-box {
          border: 1px solid #eaeaea;
          padding: 25px;
          border-radius: 6px;
          background: #fafafa;
        }

        .shipping-highlight {
          background: #f3f3f3;
          padding: 20px;
          border-left: 4px solid #111;
          margin-top: 20px;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .shipping-header h1 {
            font-size: 30px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="shipping-header">
        <h1>Shipping Information</h1>
        <p>Everything you need to know about our delivery process</p>
      </div>

      {/* DELIVERY AREAS */}
      <div className="shipping-section">
        <h3>Delivery Locations</h3>
        <div className="shipping-box">
          <p>
            We currently deliver across most cities and towns in India.
            Our logistics partners ensure safe and timely delivery of
            all orders.
          </p>
        </div>
      </div>

      {/* DELIVERY TIME */}
      <div className="shipping-section">
        <h3>Estimated Delivery Time</h3>
        <ul>
          <li>Metro cities: 3–5 working days</li>
          <li>Other cities & towns: 5–7 working days</li>
          <li>Remote locations: Up to 10 working days</li>
        </ul>
      </div>

      {/* SHIPPING CHARGES */}
      <div className="shipping-section">
        <h3>Shipping Charges</h3>
        <p>
          Shipping charges are calculated at checkout based on your
          location and order value.
        </p>

        <div className="shipping-highlight">
          Free shipping on all orders above ₹1,999.
        </div>
      </div>

      {/* ORDER TRACKING */}
      <div className="shipping-section">
        <h3>Order Tracking</h3>
        <p>
          Once your order is shipped, you will receive a tracking link
          via SMS and email to monitor your shipment status.
        </p>
      </div>

      {/* IMPORTANT NOTE */}
      <div className="shipping-section">
        <h3>Important Notes</h3>
        <ul>
          <li>Delivery timelines may vary during sale periods.</li>
          <li>Orders are not shipped on public holidays.</li>
          <li>Please ensure your address and contact details are correct.</li>
        </ul>
      </div>
    </div>
  );
}
