import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductPage.css";

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);

  // ✅ Fetch product from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await res.json();

        setProduct({
          id: data._id,
          name: data.name,
          price: data.price,
          salePrice: data.salePrice,
          description: data.description,
          category: data.category,
          image: `http://localhost:5000${data.image}`,
          cartId: Date.now(), // unique id for cart item
        });
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  // ✅ Show size options only for specific categories
  const showSize =
    ["dresses", "tops", "clothing", "look"].includes(product.category);

  // ✅ Add to Cart (silent, no alert, redirect to cart page)
  const handleAddToCart = () => {
    addToCart({
      ...product,
      qty,
      ...(showSize && { size }),
      cartId: Date.now(),
    });
    navigate("/cart"); // redirect to cart page
  };

  // ✅ Buy Now (login required, direct checkout)
  const handleBuyNow = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      navigate("/account");
      return;
    }

    const buyNowProduct = {
      ...product,
      qty,
      ...(showSize && { size }),
    };

    localStorage.setItem("buyNowProduct", JSON.stringify(buyNowProduct));
    navigate("/checkout");
  };

  return (
    <div className="product-page">
      {/* IMAGE */}
      <div className="image-box">
        <img src={product.image} alt={product.name} />
      </div>

      {/* PRODUCT INFO */}
      <div className="product-info">
        <h1>{product.name}</h1>

        <p className="price">
          ₹{product.salePrice} <span>₹{product.price}</span>
        </p>

        <p className="desc">{product.description}</p>

        {/* SIZE SELECTION */}
        {showSize && (
          <>
            <h4>Size</h4>
            <div className="options">
              {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                <button
                  key={s}
                  className={size === s ? "active" : ""}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        )}

        {/* QUANTITY */}
        <h4>Quantity</h4>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
        />

        {/* ADD TO CART */}
        <button
          className="add-cart"
          style={{
            background: "#000",
            color: "#fff",
            marginTop: "10px",
            padding: "12px",
            width: "100%",
            border: "none",
            cursor: "pointer",
          }}
          onClick={handleAddToCart}
        >
          ADD TO CART
        </button>

        {/* BUY NOW */}
        <button
          className="buy-now"
          style={{
            background: "#000",
            color: "#fff",
            marginTop: "10px",
            padding: "12px",
            width: "100%",
            border: "none",
            cursor: "pointer",
          }}
          onClick={handleBuyNow}
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
}
