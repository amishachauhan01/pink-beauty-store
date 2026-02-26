// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";
import "./Navbar.css";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  // ✅ user load + listen change
  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    loadUser();
    window.addEventListener("userChanged", loadUser);
    return () => window.removeEventListener("userChanged", loadUser);
  }, []);

  // ✅ logout final
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // cart + navbar sync
    window.dispatchEvent(new Event("userChanged"));

    navigate("/account");
  };

  const closeMenu = () => setOpenMenu(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() !== "") {
      navigate(`/search?q=${value}`);
    }
  };

  return (
    <header>
      {/* TOP BAR */}
      <div className="top-bar">
        <p>Get 12% OFF ABOVE ₹1999 | Code: HOLIDAY12</p>

        <div className="top-links">
          {user ? (
            <>
              <span style={{ marginRight: "10px" }}>
                Hi, {user.name}
              </span>

              {/* ✅ SAME OLD DESIGN */}
              <Link to="/my-orders" className="my-orders">
                My Orders
              </Link>

              <button onClick={handleLogout} style={logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/account">
              <FiUser /> Account
            </Link>
          )}
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="menu-btn" onClick={() => setOpenMenu(!openMenu)}>
            {openMenu ? <FiX /> : <FiMenu />}
          </div>

          <Link to="/" className="logo" onClick={closeMenu}>
            Pink Beauty Store
          </Link>
        </div>

        {/* LINKS */}
        <ul className={`nav-links ${openMenu ? "active" : ""}`}>
          <li><Link to="/new" onClick={closeMenu}>New In</Link></li>
          <li><Link to="/clothing" onClick={closeMenu}>Clothing</Link></li>
          <li><Link to="/dresses" onClick={closeMenu}>Dresses</Link></li>
          <li><Link to="/tops" onClick={closeMenu}>Tops</Link></li>
          <li><Link to="/beauty-products" onClick={closeMenu}>Beauty Products</Link></li>
        </ul>

        {/* RIGHT */}
        <div className="nav-right">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <FiSearch />
          </div>

          {/* WISHLIST */}
          <Link to="/wishlist" className="wishlist-icon">
            <FiHeart className={wishlistItems.length > 0 ? "filled" : ""} />
            {wishlistItems.length > 0 && (
              <span className="wishlist-count">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link to="/cart" className="cart-icon">
            <FiShoppingCart />
            {cartItems.length > 0 && (
              <span className="cart-count">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}

const logoutBtn = {
  padding: "5px 10px",
  background: "#e91e51",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
