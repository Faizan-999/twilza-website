import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedProducts from "@/components/FeaturedProducts";
import HorizontalTextSlider from "@/components/HorizontalTextSlider";
import OurPartners from "@/components/OurPartners";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import TopBanner from "@/components/Topbanner";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <TopBanner />
      <FeaturedCategories />
      <HorizontalTextSlider />
      <FeaturedProducts />
      <StatsSection />
      <TestimonialsSection />
      <OurPartners />
    </div>
  );
}
