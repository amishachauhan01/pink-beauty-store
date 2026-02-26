// src/components/ProductCard.jsx
import { useWishlist } from "../context/WishlistContext";
import { FiHeart } from "react-icons/fi";
import "./ProductCard.css";

export default function ProductCard({ item }) {
  const { toggleWishlist, wishlistItems } = useWishlist();
  const isWishlisted = wishlistItems.find(p => p.id === item.id);

  return (
    <div className="product-card">
      {/* IMAGE */}
      <div className="image-wrapper">
        <img src={item.image} alt={item.name} />

        {/* HEART BUTTON ON TOP RIGHT */}
        <button
          className={`wishlist-btn ${isWishlisted ? "filled" : ""}`}
          onClick={() => toggleWishlist(item)}
        >
          <FiHeart />
        </button>
      </div>

      {/* INFO */}
      <h3>{item.name}</h3>
      <p className="price">
        ₹{item.salePrice} <span>₹{item.price}</span>
      </p>
    </div>
  );
}
