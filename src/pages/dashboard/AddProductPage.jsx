import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UploadCloud, Sparkles, DollarSign, Package } from "lucide-react";

const AddProductPage = () => {
  // State to manage all form inputs
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    category: "Textiles", // Default value
    price: "",
    stock: "",
  });

  // Handler to update state on input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Mock AI Description generation
  const handleGenerateDescription = () => {
    if (!formData.productName) {
      alert("Please enter a product name first!");
      return;
    }
    const mockDescription = `This high-quality ${formData.productName} is handcrafted in Ethiopia, showcasing the rich cultural heritage of the region. Made with the finest local materials, it's perfect for both everyday use and special occasions. A truly unique piece from Yene Suk.`;
    setFormData((prev) => ({ ...prev, description: mockDescription }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    alert("Product submitted (demo)! \n" + JSON.stringify(formData, null, 2));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-neutral-800">
          Add a New Product
        </h1>
        <p className="mt-2 text-neutral-600">
          Fill out the details below to list a new item in the marketplace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1: Product Information */}
        <div className="p-6 bg-white rounded-lg shadow-sm border border-neutral-200/80">
          <h2 className="font-display text-xl font-semibold text-neutral-800 mb-4">
            Product Details
          </h2>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="productName"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Product Name
              </label>
              <input
                type="text"
                name="productName"
                id="productName"
                value={formData.productName}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                required
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Description
              </label>
              <textarea
                name="description"
                id="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              ></textarea>
              <button
                type="button"
                onClick={handleGenerateDescription}
                className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                <Sparkles size={16} />
                Generate with AI
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Image Upload */}
        <div className="p-6 bg-white rounded-lg shadow-sm border border-neutral-200/80">
          <h2 className="font-display text-xl font-semibold text-neutral-800 mb-4">
            Product Image
          </h2>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <UploadCloud className="mx-auto h-12 w-12 text-neutral-400" />
              <div className="flex text-sm text-neutral-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none"
                >
                  <span>Upload a file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-neutral-500">
                PNG, JPG, GIF up to 10MB
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Pricing & Inventory */}
        <div className="p-6 bg-white rounded-lg shadow-sm border border-neutral-200/80">
          <h2 className="font-display text-xl font-semibold text-neutral-800 mb-4">
            Pricing & Inventory
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Price ($)
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  name="price"
                  id="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full pl-10 border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="stock"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Stock Quantity
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Package className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  name="stock"
                  id="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full pl-10 border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="0"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              >
                <option>Textiles</option>
                <option>Food & Beverage</option>
                <option>Accessories</option>
                <option>Home Goods</option>
                <option>Spices</option>
                <option>Jewelry</option>
              </select>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-4">
          <Link
            to="/dashboard/products"
            className="px-6 py-2 border border-neutral-300 rounded-lg text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-sm transition-colors"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;
