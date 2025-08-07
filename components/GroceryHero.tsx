const GroceryHero = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-emerald-50 to-green-50 px-24">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-emerald-300"></div>
        <div className="absolute bottom-10 right-20 w-32 h-32 rounded-full bg-green-400"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-yellow-400 rounded-full"></div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="md:w-1/2 z-10">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full mb-4 text-sm font-medium">
              Fresh & Organic
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
              Groceries Delivered to Your{" "}
              <span className="text-emerald-600">Doorstep</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg">
              Get fresh produce, pantry staples, and household essentials
              delivered in as little as 30 minutes. Quality guaranteed!
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
                Shop Now
              </button>
              <button className="bg-white hover:bg-gray-100 text-emerald-600 font-bold py-3 px-8 rounded-full border-2 border-emerald-200 shadow-sm transition duration-300">
                Download App
              </button>
            </div>

            {/* Stats Section */}
            <div className="mt-12 flex flex-wrap gap-8">
              <div className="flex items-center">
                <div className="bg-emerald-100 p-3 rounded-full mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-xl">30 Min</h3>
                  <p className="text-gray-600">Delivery</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="bg-emerald-100 p-3 rounded-full mr-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-xl">100%</h3>
                  <p className="text-gray-600">Fresh Guarantee</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="md:w-1/2 mt-16 md:mt-0 z-10">
            <div className="relative">
              {/* Main grocery image */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
                  alt="Fresh Groceries"
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center">
                  <div className="bg-yellow-400 p-2 rounded-full mr-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-yellow-800"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">2500+</h3>
                    <p className="text-gray-600 text-sm">Products</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-emerald-600 text-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">20% OFF</div>
                  <div className="text-sm">First Order</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroceryHero;
