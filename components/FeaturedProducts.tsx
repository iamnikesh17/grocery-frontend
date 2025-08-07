"use client";

import { fetchBestSellers } from "@/services/products.service";
import { Product } from "@/types/product.types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchBestSellers,
  });

  return isLoading ? (
    <div>Loading...</div>
  ) : (
    <section className="py-16 bg-emerald-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Fresh Picks of the Week
            </h2>
            <p className="text-lg text-gray-600">
              Quality produce at unbeatable prices
            </p>
          </div>
          <button className="mt-4 md:mt-0 text-emerald-600 font-semibold hover:underline">
            View All Products →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
