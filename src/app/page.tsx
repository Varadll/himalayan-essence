import { HeroSection } from "@/components/home/HeroSection";
import { OpeningInfo } from "@/components/home/OpeningInfo";
import { FeaturedDishes } from "@/components/home/FeaturedDishes";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OpeningInfo />
      <FeaturedDishes />
      <AboutPreview />
      <FeaturesSection />
      <CTASection />
    </>
  );
}
