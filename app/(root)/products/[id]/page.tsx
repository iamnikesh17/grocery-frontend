"use client";

import { getProductDetail } from "@/services/products.service";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types/product.types";
import { useQuery } from "@tanstack/react-query";
import { useState, use, useEffect } from "react";

const ProductPage = ({ params }: { params: Promise<{ id: string }> }) => {
  // Unwrap params using React.use()
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInCart, setIsInCart] = useState(false);

  const { addToCart, cart, removeFromCart } = useCartStore();

  useEffect(() => {
    const isProductInCart = cart.some((item) => item._id === productId);
    if (isProductInCart) {
      setIsInCart(true);
    } else {
      setIsInCart(false);
    }
  }, [cart]);

  const product = {
    id: 1,
    name: "Organic Hass Avocados",
    price: 2.99,
    originalPrice: 3.99,
    discount: 25,
    rating: 4.7,
    reviewCount: 128,
    description:
      "Creamy, nutrient-rich organic Hass avocados, perfect for guacamole, salads, or toast. Grown sustainably in California.",
    images: [
      "https://images.unsplash.com/photo-1603048719537-93e138259f14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80",
      "https://images.unsplash.com/photo-1519098901909-b1553a1190af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80",
      "https://images.unsplash.com/photo-1589927986089-35812388d1f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80",
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80",
    ],
    details: {
      origin: "California, USA",
      weight: "200g each",
      organic: true,
      stock: 42,
      delivery: "Same day delivery available",
    },
    nutrition: {
      calories: 160,
      fat: 15,
      carbs: 9,
      protein: 2,
    },
  };

  const { data, isLoading, error } = useQuery<Product>({
    queryKey: ["product", productId],
    queryFn: () => getProductDetail(productId),
    staleTime: 5000,
    enabled: !!productId,
  });

  return isLoading ? (
    <div>Loading...</div>
  ) : (
    <div className="bg-gray-50">
      {/* Breadcrumb Navigation */}

      {/* Main Product Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Product Images */}
          <div className="mb-8 lg:mb-0">
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
              {data?.images && (
                <img
                  src={data?.images[selectedImage]}
                  alt={data.name}
                  className="w-full h-80 object-contain rounded-lg"
                />
              )}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {data?.images?.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-white rounded-lg shadow-sm p-2 border-2 ${
                    selectedImage === index
                      ? "border-emerald-500"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className="w-full h-20 object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {data?.name}
                </h1>
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.floor(product.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-gray-600 ml-1">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                  <span className="text-emerald-600 font-medium">
                    In Stock ({data?.stock})
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <svg
                  className={`w-6 h-6 ${
                    isFavorite ? "text-red-500 fill-current" : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            <div className="mb-6">
              <div className="flex items-center">
                <span className="text-3xl font-bold text-gray-900 mr-3">
                  ${data?.price.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-gray-700 mb-4">{data?.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-500">Origin</div>
                  <div className="font-medium">{product.details.origin}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-medium">{product.details.weight}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-500">Certification</div>
                  <div className="font-medium">
                    {product.details.organic ? "USDA Organic" : "Conventional"}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Nutrition Facts (per serving)
              </h3>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div className="border-r border-gray-200">
                    <div className="text-sm text-gray-500">Calories</div>
                    <div className="font-bold">
                      {product.nutrition.calories}
                    </div>
                  </div>
                  <div className="border-r border-gray-200">
                    <div className="text-sm text-gray-500">Fat</div>
                    <div className="font-bold">{product.nutrition.fat}g</div>
                  </div>
                  <div className="border-r border-gray-200">
                    <div className="text-sm text-gray-500">Carbs</div>
                    <div className="font-bold">{product.nutrition.carbs}g</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Protein</div>
                    <div className="font-bold">
                      {product.nutrition.protein}g
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {isInCart ? (
                <button
                  onClick={() => removeFromCart(data?._id!)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300"
                >
                  Remove from cart
                </button>
              ) : (
                <button
                  onClick={() => addToCart(data!)}
                  className="flex-1 bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-bold py-3 px-6 rounded-lg shadow-sm transition duration-300"
                >
                  Add to Cart
                </button>
              )}

              <button className="flex-1 bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 font-bold py-3 px-6 rounded-lg shadow-sm transition duration-300">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
