// BeautyProducts.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import "./BeautyProducts.css";

export default function BeautyProducts() {
  const { toggleWishlist, wishlistItems } = useWishlist();

  const [beautyProducts, setBeautyProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH BEAUTY PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchBeautyProducts = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/products/category/beauty"
        );
        const data = await res.json();

        // 🔥 _id → id mapping (MOST IMPORTANT)
        const formatted = data.map(item => ({
          id: item._id,
          name: item.name,
          price: item.price,
          salePrice: item.salePrice,
          description: item.description,
          image: `http://localhost:5000${item.image}`
        }));

        setBeautyProducts(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching beauty products:", error);
        setLoading(false);
      }
    };

    fetchBeautyProducts();
  }, []);

  // ✅ Wishlist check
  const isWishlisted = (id) =>
    wishlistItems.some(item => item.id === id);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading beauty products...</p>;
  }

  return (
    <section className="beauty-page">
      {/* Header */}
      <div className="beauty-header">
        <h1>BEAUTY PRODUCTS</h1>
        <p>Skincare & Makeup essentials ✨</p>
      </div>

      {/* Grid */}
      <div className="beauty-grid">
        {beautyProducts.length === 0 ? (
          <p>No beauty products found.</p>
        ) : (
          beautyProducts.map(item => (
            <div className="beauty-card" key={item.id}>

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
                <div className="beauty-img">
                  <img src={item.image} alt={item.name} />
                </div>
              </Link>

              {/* Info */}
              <div className="beauty-info">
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
