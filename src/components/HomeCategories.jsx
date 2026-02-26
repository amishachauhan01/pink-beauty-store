//HomeCategories.jsx
import { Link } from "react-router-dom";
import "./HomeCategories.css";

// Images from assets
import newInImg from "../assets/cat-coords.jpg";
import clothingImg from "../assets/cat-sale.jpg";
import dressesImg from "../assets/cat-dresses.jpg";
import topsImg from "../assets/cat-tops.jpg";
import beautyImg from "../assets/cat-beauty.jpg";

export default function HomeCategories() {
  const categories = [
    { title: "NEW IN", image: newInImg, link: "/new" },
    { title: "CLOTHING", image: clothingImg, link: "/clothing" },
    { title: "DRESSES", image: dressesImg, link: "/dresses" },
    { title: "TOPS", image: topsImg, link: "/tops" },

    // ✅ FIXED ROUTE
    { title: "BEAUTY PRODUCTS", image: beautyImg, link: "/beauty-products" },
  ];

  return (
    <section className="home-categories">
      {categories.map((cat) => (
        <Link to={cat.link} className="category-box" key={cat.title}>
          <img src={cat.image} alt={cat.title} />
          <div className="overlay">
            <h3>{cat.title}</h3>
            <span>Shop Now</span>
          </div>
        </Link>
      ))}
    </section>
  );
}
