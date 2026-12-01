import Banner from "./components/banner";
import FeaturedRestaurants from "./components/featuredRestaurents";
import BottomBanner from "./components/bottomBanner";
import PopularFoods from "./components/popularFoods";
import WhyChooseFoodly from "./components/whyChooseFoodly";
import ReviewsPage from "./components/reviews";
import BecomeVendorPage from "./components/becomeVendor";
import Category from "./components/categories";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Banner />/
      <Category />
      <FeaturedRestaurants />
      <BottomBanner />
      <PopularFoods />
      <WhyChooseFoodly />
      <ReviewsPage />
      <BecomeVendorPage />
    </>
  );
}
