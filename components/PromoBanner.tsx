const PromoBanner = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-600 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="inline-block bg-yellow-400 text-emerald-900 px-4 py-1 rounded-full mb-4 font-bold">
              Limited Time Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get 30% Off Your First Order!
            </h2>
            <p className="text-lg max-w-xl">
              Use code WELCOME30 at checkout. New customers only. Offer expires
              in:
            </p>
            <div className="flex space-x-4 mt-6">
              <div className="bg-emerald-800 rounded-lg p-3 text-center">
                <span className="text-2xl font-bold">02</span>
                <p className="text-sm">Days</p>
              </div>
              <div className="bg-emerald-800 rounded-lg p-3 text-center">
                <span className="text-2xl font-bold">12</span>
                <p className="text-sm">Hours</p>
              </div>
              <div className="bg-emerald-800 rounded-lg p-3 text-center">
                <span className="text-2xl font-bold">45</span>
                <p className="text-sm">Mins</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white text-emerald-800 rounded-2xl p-8 max-w-md shadow-2xl">
              <h3 className="font-bold text-2xl mb-4">First Order Discount</h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span>30% off all items</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span>Free delivery</span>
                </li>
                <li className="flex items-center">
                  <span className="text-emerald-600 mr-2">✓</span>
                  <span>No minimum order</span>
                </li>
              </ul>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
                Claim Your Discount
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
