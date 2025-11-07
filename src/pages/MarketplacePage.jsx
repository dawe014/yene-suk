import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { products as allProducts } from "../data/products";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import { Frown } from "lucide-react";

// Get unique values for filters from our data
const allCategories = [...new Set(allProducts.map((p) => p.category))];
const allLocations = [...new Set(allProducts.map((p) => p.city))];

const MarketplacePage = () => {
  // State for the products that will be displayed
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  // States for each filter control
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [price, setPrice] = useState(500); // Max price

  // This useEffect hook runs whenever a filter state changes
  useEffect(() => {
    let result = allProducts;

    // 1. Filter by Category
    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // 2. Filter by Location
    if (selectedLocation) {
      result = result.filter((product) => product.city === selectedLocation);
    }

    // 3. Filter by Price
    result = result.filter((product) => product.price <= price);

    setFilteredProducts(result);
  }, [selectedCategories, selectedLocation, price]); // Dependency array

  // --- Handler Functions ---
  const handleCategoryChange = (category) => {
    setSelectedCategories(
      (prev) =>
        prev.includes(category)
          ? prev.filter((c) => c !== category) // Uncheck: remove category
          : [...prev, category] // Check: add category
    );
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
  };

  const handlePriceChange = (e) => {
    setPrice(e.target.value);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  return (
    <div className="bg-neutral-100 min-h-screen">
      <div className="bg-white border-b border-neutral-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <h1 className="font-display text-4xl font-extrabold text-neutral-800">
            Marketplace
          </h1>
          <p className="font-sans text-neutral-600 mt-2">
            Discover unique goods from the best local sellers across Ethiopia.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <FilterSidebar
            categories={allCategories}
            locations={allLocations}
            selectedCategories={selectedCategories}
            onCategoryChange={handleCategoryChange}
            price={price}
            onPriceChange={handlePriceChange}
            selectedLocation={selectedLocation}
            onLocationChange={handleLocationChange}
          />

          <main className="flex-grow">
            <div className="flex justify-between items-center mb-6">
              <p className="font-sans text-sm text-neutral-600">
                Showing{" "}
                <span className="font-bold text-neutral-800">
                  {filteredProducts.length} products
                </span>
              </p>
              {/* Sorting can be added here later */}
            </div>

            {filteredProducts.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20">
                <Frown className="mx-auto w-16 h-16 text-neutral-400" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-neutral-700">
                  No Products Found
                </h3>
                <p className="mt-2 text-neutral-500">
                  Try adjusting your filters to find what you're looking for.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
