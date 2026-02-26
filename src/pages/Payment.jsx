import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const [method, setMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  if (!state) {
    navigate("/");
    return null;
  }

  const { products, total, address } = state;

  const payNow = async () => {
    try {
      setProcessing(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          products: products.map((p) => ({
            productId: p._id,
            name: p.name,
            image: p.image,
            price: p.salePrice || p.price,
            qty: p.qty || 1,
          })),
          totalAmount: total,
          address,
          paymentMethod: method.toUpperCase(),
          paymentStatus: "paid",
        }),
      });

      if (!res.ok) throw new Error();

      const order = await res.json();

      clearCart();
      localStorage.removeItem("buyNowProduct");

      setTimeout(() => {
        navigate("/order-success", { state: order });
      }, 900);

    } catch {
      alert("Payment failed");
      setProcessing(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1>Secure Checkout</h1>
        <p>Choose your payment method</p>
      </div>

      <div style={styles.grid}>

        {/* LEFT */}
        <div style={styles.left}>

          <h3>Payment Options</h3>

          <div style={styles.methodGrid}>
            <MethodCard
              title="Card"
              subtitle="Visa • Master • RuPay"
              active={method === "card"}
              onClick={() => setMethod("card")}
            />
            <MethodCard
              title="UPI"
              subtitle="GPay • PhonePe"
              active={method === "upi"}
              onClick={() => setMethod("upi")}
            />
            <MethodCard
              title="COD"
              subtitle="Cash on Delivery"
              active={method === "cod"}
              onClick={() => setMethod("cod")}
            />
          </div>

          {method === "card" && (
            <div style={styles.form}>
              <input style={styles.input} placeholder="Card Number" />
              <input style={styles.input} placeholder="Card Holder Name" />
              <div style={{ display: "flex", gap: 10 }}>
                <input style={styles.input} placeholder="MM/YY" />
                <input style={styles.input} placeholder="CVV" />
              </div>
            </div>
          )}

          {method === "upi" && (
            <div style={styles.form}>
              <input style={styles.input} placeholder="Enter UPI ID" />
            </div>
          )}

          {method === "cod" && (
            <div style={styles.codBox}>
              Pay cash when order arrives at your address.
            </div>
          )}

          {/* ADDRESS CARD */}
          <div style={styles.addressCard}>
            <h4>Delivery Address</h4>
            <p>{address.name}</p>
            <p>{address.city} - {address.pincode}</p>
          </div>

        </div>

        {/* RIGHT — SUMMARY */}
        <div style={styles.right}>
          <h3>Order Summary</h3>

          {products.map((p) => (
            <div key={p.cartId || p._id} style={styles.productRow}>
              <img src={p.image} alt="" style={styles.img} />
              <div style={{ flex: 1 }}>
                <div>{p.name}</div>
                <small>Qty: {p.qty || 1}</small>
              </div>
              <strong>₹{(p.salePrice || p.price) * (p.qty || 1)}</strong>
            </div>
          ))}

          <hr />

          <div style={styles.totalRow}>
            <span>Total Payable</span>
            <span>₹{total}</span>
          </div>

          <button
            style={{
              ...styles.payBtn,
              opacity: processing ? 0.7 : 1,
              transform: processing ? "scale(.98)" : "scale(1)",
            }}
            onClick={payNow}
            disabled={processing}
          >
            {processing ? "Processing..." : `Pay ₹${total}`}
          </button>

          <p style={styles.secure}>🔒 Encrypted Demo Payment</p>
        </div>

      </div>
    </div>
  );
}

/* ---------- SMALL COMPONENT ---------- */

function MethodCard({ title, subtitle, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: 16,
        borderRadius: 10,
        cursor: "pointer",
        border: active ? "2px solid black" : "1px solid #ddd",
        background: active ? "#f5f5f5" : "white",
        transition: "0.2s",
      }}
    >
      <strong>{title}</strong>
      <div style={{ fontSize: 13, color: "#666" }}>{subtitle}</div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    maxWidth: 1100,
    margin: "30px auto",
    padding: 20,
  },

  header: {
    marginBottom: 25,
    padding: 20,
    borderRadius: 12,
    background: "linear-gradient(135deg,#000,#333)",
    color: "white",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1.2fr .8fr",
    gap: 30,
  },

  left: {
    background: "#fafafa",
    padding: 25,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,.05)",
  },

  right: {
    background: "white",
    padding: 25,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(0,0,0,.08)",
  },

  methodGrid: {
    display: "grid",
    gap: 12,
    marginTop: 15,
  },

  form: {
    marginTop: 18,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  input: {
    padding: 12,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 14,
  },

  codBox: {
    marginTop: 15,
    padding: 12,
    background: "#fff8e1",
    borderRadius: 8,
    fontSize: 14,
  },

  addressCard: {
    marginTop: 25,
    padding: 15,
    borderRadius: 10,
    background: "white",
    border: "1px solid #eee",
  },

  productRow: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  img: {
    width: 50,
    height: 50,
    objectFit: "cover",
    borderRadius: 6,
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 18,
    fontWeight: "bold",
  },

  payBtn: {
    width: "100%",
    padding: 15,
    marginTop: 20,
    background: "black",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    cursor: "pointer",
    transition: "0.2s",
  },

  secure: {
    textAlign: "center",
    marginTop: 12,
    color: "#777",
    fontSize: 13,
  },
};
