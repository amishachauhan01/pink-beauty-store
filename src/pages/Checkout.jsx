import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart } = useCart();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/account");
      return;
    }

    const selectedAddress = JSON.parse(
      localStorage.getItem("selectedAddress")
    );

    if (!selectedAddress) {
      alert("Please select address first");
      navigate("/address");
      return;
    }

    const buyNowProduct = JSON.parse(localStorage.getItem("buyNowProduct"));

    const merged = [
      ...cartItems,
      ...(buyNowProduct ? [buyNowProduct] : []),
    ];

    if (merged.length === 0) {
      navigate("/");
      return;
    }

    setProducts(merged);
  }, [cartItems, navigate]);

  const total = products.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * (item.qty || 1),
    0
  );

  // ✅ PAYMENT PAGE PAR JAYEGA — order yaha create nahi hoga
  const placeOrderHandler = () => {
    const selectedAddress = JSON.parse(
      localStorage.getItem("selectedAddress")
    );

    navigate("/payment", {
      state: { products, total, address: selectedAddress },
    });
  };

  return (
    <div style={{ padding: 40, maxWidth: 900, margin: "auto" }}>
      <h1>Checkout</h1>

      {products.map((item) => (
        <div key={item.cartId || item._id} style={row}>
          <div style={left}>
            <img src={item.image} alt={item.name} style={img} />
            <div>
              <h4>{item.name}</h4>
              <p>Qty: {item.qty || 1}</p>
            </div>
          </div>

          <div>
            ₹{(item.salePrice || item.price) * (item.qty || 1)}

            {item.cartId && (
              <button
                onClick={() => removeFromCart(item.cartId)}
                style={removeBtn}
              >
                Remove
              </button>
            )}
          </div>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>

      <button style={placeBtn} onClick={placeOrderHandler}>
        CONTINUE TO PAYMENT
      </button>
    </div>
  );
}

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 12,
  borderBottom: "1px solid #ddd",
};

const left = { display: "flex", gap: 15, alignItems: "center" };

const img = { width: 80, height: 80, objectFit: "cover" };

const removeBtn = {
  background: "#e91e51",
  color: "#fff",
  border: "none",
  padding: "4px 8px",
  cursor: "pointer",
};

const placeBtn = {
  marginTop: 20,
  width: "100%",
  padding: 14,
  background: "black",
  color: "white",
  border: "none",
};
