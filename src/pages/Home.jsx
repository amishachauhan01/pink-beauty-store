import BannerSlider from "../components/BannerSlider";
import HomeCategories from "../components/HomeCategories";
import GetTheLook from "../components/GetTheLook";

export default function Home() {
  return (
    <>
      <BannerSlider />
      <HomeCategories />

       <GetTheLook /> {/* ✅ GET THE LOOK section */}
    </>
  );
}