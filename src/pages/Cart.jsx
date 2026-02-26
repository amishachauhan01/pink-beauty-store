import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const { cartItems, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return <h2 className="empty-cart">Your cart is empty 🛒</h2>;
  }

  return (
    <div className="cart-container">

      <div className="cart-left">
        <h1>Shopping Bag</h1>

        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Details</th>
              <th>Price</th>
              <th className="action-col">Action</th>
            </tr>
          </thead>

          <tbody>
            {cartItems.map((item) => (
              <tr key={item.cartId}>

                <td className="product-img">
                  <img
                    src={item.image}
                    alt={item.name || "product"}
                    className="cart-img"
                  />
                </td>

                <td className="product-details">
                  <h3>{item.name}</h3>
                  {item.size && <p>Size: {item.size}</p>}
                  {item.color && <p>Color: {item.color}</p>}
                  <p>Qty: {item.qty}</p>
                </td>

                <td className="price-cell">
                  ₹{(item.salePrice || item.price) * item.qty}
                </td>

                <td className="action-col">
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.cartId)}
                  >
                    Remove
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-right">
        <h2>Order Summary</h2>

        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{totalPrice}</span>
        </div>

        <div className="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <hr />

        <div className="summary-row total">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>

        <button
          className="checkout-btn"
          onClick={() => {
            const token = localStorage.getItem("token");
            if (!token) {
              navigate("/account");
              return;
            }
            navigate("/address");
          }}
        >
          SELECT ADDRESS
        </button>
      </div>

    </div>
  );
}
