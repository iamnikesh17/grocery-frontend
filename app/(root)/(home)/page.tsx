import CategoryShowCase from "@/components/CategoryShowCase";
import FeaturedProducts from "@/components/FeaturedProducts";
import GroceryHero from "@/components/GroceryHero";
import PromoBanner from "@/components/PromoBanner";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <GroceryHero />
      <CategoryShowCase />
      <FeaturedProducts />
      <PromoBanner />
    </div>
  );
};

export default HomePage;
