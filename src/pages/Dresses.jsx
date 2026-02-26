// Dresses.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import "./Dresses.css";

export default function Dresses() {
  const { toggleWishlist, wishlistItems } = useWishlist();
  const [dresses, setDresses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDresses = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/products/category/dresses"
        );
        const data = await res.json();

        // 🔥 IMPORTANT: _id → id mapping
        const formatted = data.map(item => ({
          id: item._id,
          name: item.name,
          price: item.price,
          salePrice: item.salePrice,
          image: `http://localhost:5000${item.image}`,
          description: item.description
        }));

        setDresses(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchDresses();
  }, []);

  const isWishlisted = (id) =>
    wishlistItems.some(item => item.id === id);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading dresses...</p>;
  }

  return (
    <div className="dresses-page">
      <div className="dresses-banner">
        <h1>DRESSES</h1>
        <p>Effortless styles for every occasion</p>
      </div>

      <div className="dresses-grid">
        {dresses.map(item => (
          <div className="dress-card" key={item.id}>

            {/* ❤️ Wishlist */}
            <button
              className={`wishlist-btn ${
                isWishlisted(item.id) ? "filled" : ""
              }`}
              onClick={() => toggleWishlist(item)}
            >
              <FiHeart />
            </button>

            {/* 👉 Product Page */}
            <Link to={`/product/${item.id}`}>
              <img src={item.image} alt={item.name} />
            </Link>

            <div className="dress-info">
              <h3>{item.name}</h3>
              <div className="price-box">
                <span className="sale-price">₹{item.salePrice}</span>
                <span className="original-price">₹{item.price}</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
