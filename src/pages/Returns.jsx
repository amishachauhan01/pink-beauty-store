export default function Returns() {
  return (
    <div className="returns-page">
      {/* 🔥 CSS INSIDE SAME FILE */}
      <style>{`
        .returns-page {
          max-width: 1000px;
          margin: auto;
          padding: 80px 20px;
          font-family: "Helvetica Neue", Arial, sans-serif;
          color: #111;
        }

        .returns-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .returns-header h1 {
          font-size: 40px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .returns-header p {
          color: #555;
          font-size: 15px;
          margin-top: 10px;
        }

        .returns-section {
          margin-bottom: 45px;
        }

        .returns-section h3 {
          font-size: 18px;
          margin-bottom: 12px;
          font-weight: 500;
        }

        .returns-section p,
        .returns-section li {
          font-size: 14px;
          color: #555;
          line-height: 1.8;
        }

        .returns-section ul {
          padding-left: 18px;
          margin-top: 10px;
        }

        .returns-box {
          border: 1px solid #eaeaea;
          padding: 25px;
          border-radius: 6px;
          background: #fafafa;
        }

        .returns-highlight {
          background: #f3f3f3;
          padding: 20px;
          border-left: 4px solid #111;
          margin-top: 20px;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .returns-header h1 {
            font-size: 30px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="returns-header">
        <h1>Returns & Exchanges</h1>
        <p>Simple and hassle-free returns for your peace of mind</p>
      </div>

      {/* RETURN POLICY */}
      <div className="returns-section">
        <h3>Return Policy</h3>
        <div className="returns-box">
          <p>
            We offer an easy return or exchange within <strong>15 days</strong> of
            delivery. Products must be unused, unwashed, and returned with
            original tags intact.
          </p>
        </div>
      </div>

      {/* ELIGIBILITY */}
      <div className="returns-section">
        <h3>Eligibility for Returns</h3>
        <ul>
          <li>Product must be in original condition</li>
          <li>All tags and packaging should be intact</li>
          <li>Returns must be initiated within 15 days of delivery</li>
        </ul>
      </div>

      {/* NON-RETURNABLE */}
      <div className="returns-section">
        <h3>Non-Returnable Items</h3>
        <p>
          Certain products are not eligible for return due to hygiene
          reasons:
        </p>
        <ul>
          <li>Beauty & personal care items</li>
          <li>Innerwear & accessories</li>
          <li>Items marked as “Final Sale”</li>
        </ul>
      </div>

      {/* REFUND PROCESS */}
      <div className="returns-section">
        <h3>Refund Process</h3>
        <p>
          Once the returned product is received and inspected, refunds will
          be processed within <strong>7–10 working days</strong> to your
          original payment method.
        </p>

        <div className="returns-highlight">
          Shipping charges (if any) are non-refundable.
        </div>
      </div>

      {/* EXCHANGE */}
      <div className="returns-section">
        <h3>Exchanges</h3>
        <p>
          Exchanges are subject to product availability. If the requested
          item is unavailable, a refund will be initiated instead.
        </p>
      </div>

      {/* SUPPORT */}
      <div className="returns-section">
        <h3>Need Help?</h3>
        <p>
          For any return or exchange queries, please contact our support
          team through the Support page or email us.
        </p>
      </div>
    </div>
  );
}
