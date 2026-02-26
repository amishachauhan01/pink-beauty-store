import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext"; // ✅ correct
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlistItems, toggleWishlist, removeFromWishlist } = useWishlist();

  if (wishlistItems.length === 0)
    return <h2 className="empty-wishlist">Your wishlist is empty 💔</h2>;

  return (
    <section className="wishlist-page">
      <h1>My Wishlist</h1>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div className="wishlist-card" key={item.id}>

            {/* ❤️ Heart toggle */}
            <button
              className="wishlist-btn filled"
              onClick={() => toggleWishlist(item)}
            >
              <FiHeart />
            </button>

            {/* Remove button */}
            <button
              className="remove-btn"
              onClick={() => removeFromWishlist(item.id)}
            >
              Remove
            </button>

            {/* Product image → product page */}
            <Link to={`/product/${item.id}`}>
              <div className="wishlist-img">
                <img src={item.image} alt={item.name} />
              </div>
            </Link>

            <div className="wishlist-info">
              <h3>{item.name}</h3>
              <p className="price">
                ₹{item.salePrice} <span>₹{item.price}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
