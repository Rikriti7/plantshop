import { useState } from "react";
import plants from "../data/plants";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";
import SearchBar from "./SearchBar";


function FeaturedProducts() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      plant.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto py-20 px-6">

      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-4">
        Featured Products
      </h2>

      <p className="text-center text-gray-600 mb-10">
        Discover our most loved plants, perfect for your home and workspace.
      </p>
      <br/>
      <br />
      {/* Search Bar */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />
    <br/>
      <br />
      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <br/>
      <br />
      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

        {filteredPlants.length > 0 ? (
          filteredPlants.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No plants found.
          </p>
        )}

      </div>

    </section>
  );
}

export default FeaturedProducts;