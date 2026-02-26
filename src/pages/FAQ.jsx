import { useState } from "react";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does delivery take?",
      a: "Orders are usually delivered within 3–7 working days depending on your location."
    },
    {
      q: "Do you offer Cash on Delivery?",
      a: "Yes, Cash on Delivery is available on selected pin codes across India."
    },
    {
      q: "What is your return policy?",
      a: "You can return or exchange items within 7 days of delivery, provided the product is unused and tags are intact."
    },
    {
      q: "How do I track my order?",
      a: "Once your order is shipped, you will receive a tracking link via email and SMS."
    },
    {
      q: "Are your products true to size?",
      a: "Yes, all products follow standard sizing. Please refer to the size chart on the product page."
    },
    {
      q: "How can I contact customer support?",
      a: "You can reach us via the Contact page or email us at support@myfashion.com."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-page">
      {/* 🔥 CSS INSIDE SAME FILE */}
      <style>{`
        .faq-page {
          max-width: 900px;
          margin: auto;
          padding: 80px 20px;
          font-family: "Helvetica Neue", Arial, sans-serif;
          color: #111;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .faq-header h1 {
          font-size: 40px;
          font-weight: 600;
          letter-spacing: 1px;
        }

        .faq-header p {
          color: #555;
          font-size: 15px;
          margin-top: 8px;
        }

        .faq-item {
          border-bottom: 1px solid #eaeaea;
          padding: 18px 0;
          cursor: pointer;
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
          font-weight: 500;
        }

        .faq-icon {
          font-size: 22px;
          color: #888;
        }

        .faq-answer {
          margin-top: 12px;
          font-size: 14px;
          color: #555;
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .faq-header h1 {
            font-size: 30px;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="faq-header">
        <h1>Frequently Asked Questions</h1>
        <p>Everything you need to know about shopping with us</p>
      </div>

      {/* FAQ LIST */}
      {faqs.map((item, index) => (
        <div
          key={index}
          className="faq-item"
          onClick={() =>
            setOpenIndex(openIndex === index ? null : index)
          }
        >
          <div className="faq-question">
            <span>{item.q}</span>
            <span className="faq-icon">
              {openIndex === index ? "−" : "+"}
            </span>
          </div>

          {openIndex === index && (
            <div className="faq-answer">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
