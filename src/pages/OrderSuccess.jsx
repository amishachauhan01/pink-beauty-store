// src/pages/OrderSuccess.jsx
import { useLocation, useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const { state: order } = useLocation();
  const navigate = useNavigate();

  if (!order) {
    navigate("/");
    return null;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Order Placed Successfully ✅</h1>

      <div style={styles.infoBox}>
        <p><strong>Order ID:</strong> {order._id || order.id}</p>
        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
      </div>

      <div style={styles.card}>
        <h2>Order Summary</h2>

        {order.products.map((item, i) => (
          <div key={i} style={styles.row}>
            <div style={styles.left}>
              <img
                src={item.image}
                alt={item.name}
                style={styles.image}
              />
              <div>
                <div style={styles.name}>{item.name}</div>
                <div style={styles.qty}>Qty: {item.qty}</div>
              </div>
            </div>

            <div style={styles.price}>
              ₹{item.price * item.qty}
            </div>
          </div>
        ))}

        <hr />

        <div style={styles.totalRow}>
          <span>Total Paid</span>
          <span>₹{order.totalAmount || order.total}</span>
        </div>
      </div>

      <button style={styles.btn} onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  infoBox: {
    background: "#f5f5f5",
    padding: "15px",
    borderRadius: "6px",
    marginBottom: "20px",
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "20px",
    background: "#fff",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },

  left: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },

  image: {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "6px",
  },

  name: {
    fontWeight: "600",
  },

  qty: {
    fontSize: "14px",
    color: "#555",
  },

  price: {
    fontWeight: "600",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "10px",
  },

  btn: {
    marginTop: "25px",
    width: "100%",
    padding: "12px",
    border: "none",
    background: "#000",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
  },
};
