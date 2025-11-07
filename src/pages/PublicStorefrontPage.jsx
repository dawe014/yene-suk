import React from "react";
import { useParams } from "react-router-dom"; // Import useParams
import { products } from "../data/products";
import { stores } from "../data/stores"; // Import stores data
import ProductCard from "../components/ProductCard";
import { MapPin, Phone, Mail, Frown } from "lucide-react";
import StoreMap from "../components/StoreMap";
const PublicStorefrontPage = () => {
  // Get the 'storeSlug' from the URL (e.g., 'tiru-craftworks')
  const { storeSlug } = useParams();

  // Find the store data that matches the slug
  const sellerData = stores.find((store) => store.slug === storeSlug);

  // If no store is found, show an error message
  if (!sellerData) {
    return (
      <div className="text-center py-20">
        <Frown className="mx-auto w-16 h-16 text-neutral-400" />
        <h1 className="mt-4 font-display text-3xl font-bold text-neutral-700">
          Store Not Found
        </h1>
        <p className="mt-2 text-neutral-500">
          Sorry, we couldn't find the store you were looking for.
        </p>
      </div>
    );
  }

  // Filter products to show only those matching the found seller's name
  const sellerProducts = products.filter((p) => p.seller === sellerData.name);

  return (
    <div className="bg-neutral-100">
      {/* (The rest of the JSX is the same as before, it just uses the dynamic `sellerData`) */}
      <header className="relative h-64 md:h-80">
        <img
          src={sellerData.heroImageUrl}
          alt={`${sellerData.name} hero banner`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          {/* ... header content using sellerData ... */}
          <div className="text-center text-white">
            <img
              src={sellerData.logoUrl}
              alt={`${sellerData.name} logo`}
              className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-lg"
            />
            <h1 className="font-display text-4xl md:text-5xl font-bold mt-4">
              {sellerData.name}
            </h1>
            <p className="font-sans text-lg mt-2">{sellerData.tagline}</p>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* ... info bar and product grid using sellerData and sellerProducts ... */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-neutral-200/80 mb-10 flex flex-wrap justify-center items-center gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-neutral-600">
            <MapPin size={18} className="text-primary" />
            <span>
              Based in <strong>{sellerData.city}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-neutral-600">
            <Phone size={18} className="text-primary" />
            <span>
              Contact: <strong>+251-XXX-XXXX</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 text-neutral-600">
            <Mail size={18} className="text-primary" />
            <span>
              Email:{" "}
              <strong>
                contact@{sellerData.name.toLowerCase().replace(/\s/g, "")}.com
              </strong>
            </span>
          </div>
        </div>
        <h2 className="font-display text-3xl font-bold text-neutral-800 mb-8">
          Our Products
        </h2>
        {sellerProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {sellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-neutral-500 py-10">
            This seller has not added any products yet.
          </p>
        )}
      </main>
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-neutral-800">
              Our Location
            </h2>
            <p className="mt-2 font-sans text-lg text-neutral-600">
              Find us in the heart of {sellerData.city}.
            </p>
          </div>
          <div className="mt-8">
            <StoreMap
              storeName={sellerData.name}
              coordinates={sellerData.coordinates}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PublicStorefrontPage;
