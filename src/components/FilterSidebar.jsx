import React from "react";
import { SlidersHorizontal } from "lucide-react";

// The component now accepts props to handle state and events from the parent page
const FilterSidebar = ({
  categories,
  locations,
  selectedCategories,
  onCategoryChange,
  price,
  onPriceChange,
  selectedLocation,
  onLocationChange,
}) => {
  return (
    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
      <div className="bg-white p-5 rounded-lg shadow-sm border border-neutral-200/80 sticky top-24">
        <div className="flex items-center gap-3 mb-6">
          <SlidersHorizontal className="text-primary" />
          <h2 className="font-display text-xl font-semibold text-neutral-800">
            Filters
          </h2>
        </div>

        {/* Location Filter */}
        <div className="mb-6">
          <label
            htmlFor="location"
            className="font-sans text-lg font-semibold mb-3 text-neutral-700 block"
          >
            Location
          </label>
          <select
            id="location"
            value={selectedLocation}
            onChange={onLocationChange}
            className="w-full text-sm border-gray-300 rounded-md focus:ring-primary/50 focus:border-primary"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Categories Filter */}
        <div className="mb-6">
          <h3 className="font-sans text-lg font-semibold mb-3 text-neutral-700">
            Category
          </h3>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category} className="flex items-center">
                <input
                  id={category}
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryChange(category)}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/50"
                />
                <label
                  htmlFor={category}
                  className="ml-3 text-sm text-neutral-600 cursor-pointer"
                >
                  {category}
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Price Range Filter */}
        <div>
          <h3 className="font-sans text-lg font-semibold mb-4 text-neutral-700">
            Price Range
          </h3>
          <input
            type="range"
            min="0"
            max="500"
            value={price}
            onChange={onPriceChange}
            className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-xs text-neutral-500 mt-2">
            <span>$0</span>
            <span className="font-bold text-primary">${price}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
