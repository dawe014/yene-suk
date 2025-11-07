import React from "react";
import { Link } from "react-router-dom";
import { stores } from "../data/stores";
import { MapPin } from "lucide-react";

const StoreDirectoryPage = () => {
  return (
    <div className="bg-neutral-100 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-neutral-800">
            Explore Our Stores
          </h1>
          <p className="font-sans text-lg text-neutral-600 max-w-2xl mx-auto mt-4">
            Discover independent businesses and creators from across Ethiopia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <Link
              key={store.id}
              to={`/store/${store.slug}`}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <img
                src={store.heroImageUrl}
                alt={`${store.name} banner`}
                className="h-40 w-full object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <img
                  src={store.logoUrl}
                  alt={`${store.name} logo`}
                  className="w-16 h-16 rounded-full -mt-14 border-4 border-white shadow-lg"
                />
                <h2 className="font-display text-2xl font-bold text-neutral-800 mt-4 group-hover:text-primary transition-colors">
                  {store.name}
                </h2>
                <p className="text-neutral-600 mt-2 text-sm flex-grow">
                  {store.tagline}
                </p>
                <div className="flex items-center gap-2 mt-4 text-neutral-500 text-sm">
                  <MapPin size={16} />
                  <span>{store.city}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreDirectoryPage;
