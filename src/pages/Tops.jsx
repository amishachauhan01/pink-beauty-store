// Tops.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import "./Tops.css";

export default function Tops() {
  const { toggleWishlist, wishlistItems } = useWishlist();

  const [tops, setTops] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH TOPS FROM BACKEND
  useEffect(() => {
    const fetchTops = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/products/category/tops"
        );
        const data = await res.json();

        // 🔥 IMPORTANT: _id → id mapping
        const formatted = data.map(item => ({
          id: item._id,
          name: item.name,
          price: item.price,
          salePrice: item.salePrice,
          description: item.description,
          image: `http://localhost:5000${item.image}`,
        }));

        setTops(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching tops:", error);
        setLoading(false);
      }
    };

    fetchTops();
  }, []);

  // ✅ Wishlist check
  const isWishlisted = (id) =>
    wishlistItems.some(p => p.id === id);

  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Loading tops...
      </p>
    );
  }

  return (
    <section className="tops-page">
      {/* Header */}
      <div className="tops-header">
        <h1>TOPS</h1>
        <p>Stylish & everyday tops ✨</p>
      </div>

      {/* Products Grid */}
      <div className="tops-grid">
        {tops.length === 0 ? (
          <p>No tops found.</p>
        ) : (
          tops.map(item => (
            <div className="tops-card" key={item.id}>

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
                <div className="image-box">
                  <img src={item.image} alt={item.name} />
                </div>
              </Link>

              {/* Info */}
              <div className="product-info">
                <h3>{item.name}</h3>
                <div className="price-box">
                  <span className="sale-price">₹{item.salePrice}</span>
                  <span className="original-price">₹{item.price}</span>
                </div>
              </div>

            </div>
          ))
        )}
      </div>
    </section>
  );
}
