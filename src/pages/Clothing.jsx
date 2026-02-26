// Clothing.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext";
import "./Clothing.css";

export default function Clothing() {
  const { toggleWishlist, wishlistItems } = useWishlist();

  const [clothingProducts, setClothingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH CLOTHING PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchClothingProducts = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/products/category/clothing"
        );
        const data = await res.json();

        // 🔥 VERY IMPORTANT: _id → id mapping
        const formatted = data.map(item => ({
          id: item._id,
          name: item.name,
          price: item.price,
          salePrice: item.salePrice,
          description: item.description,
          image: `http://localhost:5000${item.image}`
        }));

        setClothingProducts(formatted);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching clothing products:", error);
        setLoading(false);
      }
    };

    fetchClothingProducts();
  }, []);

  // ✅ Wishlist check
  const isWishlisted = (id) =>
    wishlistItems.some(p => p.id === id);

  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Loading clothing products...
      </p>
    );
  }

  return (
    <section className="clothing-page">
      {/* Header */}
      <div className="clothing-header">
        <h1>CLOTHING</h1>
        <p>Everyday styles you’ll love ✨</p>
      </div>

      {/* Grid */}
      <div className="clothing-grid">
        {clothingProducts.length === 0 ? (
          <p>No clothing products found.</p>
        ) : (
          clothingProducts.map(item => (
            <div className="clothing-card" key={item.id}>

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
