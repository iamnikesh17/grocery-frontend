import React from "react";
import Image from "next/image";
import { Product } from "@/types/product.types";
import Link from "next/link";
const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link
      href={`/products/${product._id}`}
      className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl"
    >
      {/* <div className="bg-emerald-100 h-48 flex items-center justify-center text-7xl">
                    {product.images?.[0]}
                  </div> */}

      <div>
        {product.images?.[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            priority
            width={500}
            height={500}
            className="w-full h-48 object-cover"
          />
        )}
      </div>
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-2">{product.name}</h3>
        <div className="flex items-center">
          <span className="text-lg font-bold text-emerald-600">
            {product.price}
          </span>
        </div>
        <div className="mt-4 flex justify-between">
          <button className="text-emerald-600 font-medium hover:text-emerald-700">
            Quick Add
          </button>
          <button className="bg-emerald-100 text-emerald-600 hover:bg-emerald-200 rounded-full w-8 h-8 flex items-center justify-center">
            ♡
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
