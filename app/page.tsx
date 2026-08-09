import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { GoalExplorer } from "@/components/GoalExplorer";
import { ProductCategories } from "@/components/ProductCategories";
import { BrandMarquee } from "@/components/BrandMarquee";
import { ReflexDifference } from "@/components/ReflexDifference";
import { BrandStory } from "@/components/BrandStory";
import { LocationFinder } from "@/components/LocationFinder";
import { ExpertAdvice } from "@/components/ExpertAdvice";
import { FranchiseCTA } from "@/components/FranchiseCTA";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <GoalExplorer />
        <ProductCategories />
        <BrandMarquee />
        <ReflexDifference />
        <BrandStory />
        <LocationFinder />
        <ExpertAdvice />
        <FranchiseCTA />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
