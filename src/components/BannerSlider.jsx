import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

import "./BannerSlider.css";

export default function BannerSlider() {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <div className="banner-wrapper">
      <Slider {...settings}>
        <div className="banner-slide">
          <img src={banner1} alt="banner1" />
        </div>

        <div className="banner-slide">
          <img src={banner2} alt="banner2" />
        </div>

        <div className="banner-slide">
          <img src={banner3} alt="banner3" />
        </div>
      </Slider>
    </div>
  );
}
