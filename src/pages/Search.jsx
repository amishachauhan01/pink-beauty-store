import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import products from "../data/products";

export default function Search() {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get("q") || "";

  const [results, setResults] = useState([]);

  // 🔥 RE-RENDER ON QUERY CHANGE
  useEffect(() => {
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  return (
    <div className="search-page">
      {/* CSS */}
      <style>{`
        .search-page { padding: 2rem; }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .product-card {
          text-decoration: none;
          color: #333;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 12px;
          background: #fff;
        }
        .product-card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          border-radius: 8px;
        }
        @media (max-width: 768px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .product-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <h2>
        Search results for:{" "}
        <span style={{ color: "hotpink" }}>{query}</span>
      </h2>

      {results.length === 0 ? (
        <p>No products found 😢</p>
      ) : (
        <div className="product-grid">
          {results.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="product-card"
            >
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p>₹{item.salePrice ?? item.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
