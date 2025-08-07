const CategoryShowCase = () => {
  const categories = [
    { id: 1, name: "Fresh Fruits", icon: "🍎", count: 120 },
    { id: 2, name: "Vegetables", icon: "🥦", count: 95 },
    { id: 3, name: "Dairy & Eggs", icon: "🥚", count: 65 },
    { id: 4, name: "Meat & Seafood", icon: "🍗", count: 42 },
    { id: 5, name: "Bakery", icon: "🥐", count: 78 },
    { id: 6, name: "Pantry", icon: "🥫", count: 210 },
    { id: 7, name: "Beverages", icon: "🧃", count: 150 },
    { id: 8, name: "Snacks", icon: "🍪", count: 185 },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find everything you need from fresh produce to pantry essentials
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-gray-50 rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:border-emerald-500 hover:border-2 cursor-pointer"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">
                {category.name}
              </h3>
              <p className="text-sm text-gray-500">{category.count} items</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowCase;
