// GetTheLook.jsx
import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./GetTheLook.css";

export default function GetTheLook() {
  const [looks, setLooks] = useState([]);
  const sliderRef = useRef(null);

  let isDown = false;
  let startX;
  let scrollLeft;

  // 🔥 FETCH LOOK PRODUCTS
  useEffect(() => {
    const fetchLooks = async () => {
      const res = await fetch(
        "http://localhost:5000/api/products/category/look"
      );
      const data = await res.json();
      setLooks(data);
    };
    fetchLooks();
  }, []);

  // 👉 DRAG
  const startDrag = (e) => {
    isDown = true;
    sliderRef.current.classList.add("dragging");
    startX = e.pageX || e.touches[0].pageX;
    scrollLeft = sliderRef.current.scrollLeft;
  };

  const stopDrag = () => {
    isDown = false;
    sliderRef.current.classList.remove("dragging");
  };

  const onDrag = (e) => {
    if (!isDown) return;
    const x = e.pageX || e.touches[0].pageX;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  // 🔁 TRUE INFINITE AUTO SCROLL
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const scroll = setInterval(() => {
      slider.scrollLeft += 1;

      // 🔁 half width cross = jump back
      if (slider.scrollLeft >= slider.scrollWidth / 2) {
        slider.scrollLeft = 0;
      }
    }, 30);

    return () => clearInterval(scroll);
  }, []);

  return (
    <section className="get-look">
      <h2>GET THE LOOK</h2>

      <div
        className="look-grid"
        ref={sliderRef}
        onMouseDown={startDrag}
        onMouseLeave={stopDrag}
        onMouseUp={stopDrag}
        onMouseMove={onDrag}
        onTouchStart={startDrag}
        onTouchEnd={stopDrag}
        onTouchMove={onDrag}
      >
        {/* 🔥 DUPLICATE ARRAY */}
        {[...looks, ...looks].map((item, index) => (
          <Link
            to={`/product/${item._id}`}
            className="look-card"
            key={index}
          >
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
            />
            <div className="look-overlay">
              <div className="look-content">
                <h3>{item.name}</h3>
                <span>SHOP THE LOOK</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
