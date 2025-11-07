import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Store, UploadCloud } from "lucide-react";

const CreateStorePage = () => {
  const navigate = useNavigate();
  const [storeData, setStoreData] = useState({
    storeName: "",
    tagline: "",
    location: "Addis Ababa",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStoreData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd save this data to your backend
    alert(
      "Store created successfully! \n" + JSON.stringify(storeData, null, 2)
    );
    // Redirect the new seller to their dashboard
    navigate("/dashboard");
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-neutral-200/80">
      <div className="text-center">
        <Store className="mx-auto w-12 h-12 text-primary mb-2" />
        <h2 className="font-display text-2xl font-bold text-neutral-800">
          Set Up Your Store
        </h2>
        <p className="text-neutral-600 text-sm mt-2">
          This is your shop's identity on Yene Suk.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label
            htmlFor="storeName"
            className="block text-sm font-medium text-neutral-700"
          >
            Store Name
          </label>
          <input
            type="text"
            name="storeName"
            id="storeName"
            value={storeData.storeName}
            onChange={handleChange}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="tagline"
            className="block text-sm font-medium text-neutral-700"
          >
            Store Tagline{" "}
            <span className="text-xs text-neutral-400">(Optional)</span>
          </label>
          <input
            type="text"
            name="tagline"
            id="tagline"
            value={storeData.tagline}
            onChange={handleChange}
            placeholder="e.g., Authentic Ethiopian Crafts"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-neutral-700"
          >
            Location
          </label>
          <select
            id="location"
            name="location"
            value={storeData.location}
            onChange={handleChange}
            className="w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          >
            <option>Addis Ababa</option>
            <option>Gondar</option>
            <option>Axum</option>
            <option>Sidama</option>
            <option>Jimma</option>
            <option>Dessie</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Store Logo
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <UploadCloud className="mx-auto h-12 w-12 text-neutral-400" />
              <div className="flex text-sm text-neutral-600">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark"
                >
                  <span>Upload an image</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                  />
                </label>
              </div>
              <p className="text-xs text-neutral-500">PNG or JPG</p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-sm transition-colors"
        >
          Finish Setup & Go to Dashboard
        </button>
      </form>
    </div>
  );
};

export default CreateStorePage;
