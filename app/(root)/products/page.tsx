"use client";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { fetchAllProducts } from "@/services/products.service";
import { Product } from "@/types/product.types";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const ProductPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchAllProducts,
    staleTime: 5000,
  });

  return isLoading ? (
    <div>Loading...</div>
  ) : (
    <div className="min-h-screen px-4 max-w-7xl mx-auto py-12">
      <div className="flex flex-wrap gap-2">
        <Button className="bg-emerald-600">All</Button>
        <Button>Apple</Button>
        <Button>Meat</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
        {data.map((product: Product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
