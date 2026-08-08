function CategoryFilter({
  selectedCategory,
  setSelectedCategory,
}) {
  const categories = [
    "All",
    "Indoor",
    "Outdoor",
    "Succulent",
    "Flower",
    "Herb",
    "Pots & Planters",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-5 py-2 rounded-full border transition ${
            selectedCategory === category
              ? "bg-green-600 text-white border-green-600"
              : "bg-white text-gray-700 border-gray-300 hover:border-green-600 hover:text-green-600"
          }`}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default CategoryFilter;