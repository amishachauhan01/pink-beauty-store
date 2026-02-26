// src/pages/MyOrders.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/account");
      return;
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch orders");
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, navigate]);

  if (loading) return <p style={{ padding: "20px" }}>Loading orders...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;
  if (orders.length === 0) return <p style={{ padding: "20px" }}>No orders yet.</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <h2>My Orders</h2>
      {orders.map((order) => (
        <div key={order._id} style={orderCard}>
          <div style={orderHeader}>
            <span>
              <strong>Order ID:</strong> {order._id}
            </span>
            <span>
              <strong>Date:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </span>
            <span>
              <strong>Status:</strong> {order.status}
            </span>
            <span>
              <strong>Total:</strong> ₹{order.totalAmount}
            </span>
          </div>

          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Qty</th>
                <th style={thStyle}>Price</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((p, idx) => (
                <tr key={idx}>
                  <td style={tdStyle}>
                    <img
                      src={p.image.startsWith("http") ? p.image : `http://localhost:5000${p.image}`}
                      alt={p.name}
                      style={{ width: "50px", marginRight: "10px", verticalAlign: "middle" }}
                    />
                    {p.name}
                  </td>
                  <td style={tdStyle}>{p.qty}</td>
                  <td style={tdStyle}>₹{p.price * p.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

// ================= STYLES =================
const orderCard = {
  marginBottom: "20px",
  padding: "15px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};

const orderHeader = {
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  marginBottom: "10px",
  fontSize: "14px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  textAlign: "left",
  padding: "8px",
  background: "#f0f0f0",
};

const tdStyle = {
  padding: "8px",
  borderBottom: "1px solid #ddd",
};
