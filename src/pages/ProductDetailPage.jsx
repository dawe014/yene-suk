import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { stores } from "../data/stores";
import { Star, ShieldCheck, Frown } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductDetailPage = () => {
  const { productId } = useParams();
  const product = products.find((p) => p.id === parseInt(productId));
  const { addToCart } = useCart();

  // Find the store associated with this product
  const store = stores.find((s) => s.name === product?.seller);

  const [mainImage, setMainImage] = useState(product?.images[0]);

  if (!product) {
    return (
      <div className="text-center py-20">
        <Frown className="mx-auto w-16 h-16 text-neutral-400" />
        <h1 className="mt-4 font-display text-3xl font-bold text-neutral-700">
          Product Not Found
        </h1>
        <p className="mt-2 text-neutral-500">
          Sorry, we couldn't find the product you were looking for.
        </p>
      </div>
    );
  }

  // Generate star ratings
  const starRating = Array(5)
    .fill(null)
    .map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < Math.round(product.rating)
            ? "text-secondary"
            : "text-neutral-300"
        }`}
        fill="currentColor"
      />
    ));

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image Gallery */}
          <div>
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-auto object-cover rounded-lg shadow-md border border-neutral-200/80 mb-4"
            />
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  onClick={() => setMainImage(img)}
                  className={`w-full h-24 object-cover rounded-md cursor-pointer border-2 ${
                    mainImage === img ? "border-primary" : "border-transparent"
                  } hover:border-primary/50 transition-all`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <span className="text-sm font-semibold text-primary">
              {product.category}
            </span>
            <h1 className="font-display text-4xl font-bold text-neutral-800 mt-2">
              {product.name}
            </h1>
            <p className="font-display text-3xl font-bold text-primary mt-4">
              ${product.price.toFixed(2)}
            </p>

            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center">{starRating}</div>
              <span className="text-neutral-600">
                ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-neutral-600 mt-6 font-sans">
              {product.description}
            </p>
            <div className="mt-6">
              {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">
                  {product.stock} in stock
                </span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </div>

            <button
              onClick={() => addToCart(product)} // <-- ADD THIS
              className="mt-8 w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-sm transition-all duration-300 disabled:bg-neutral-400"
              disabled={product.stock === 0}
            >
              Add to Cart
            </button>

            {/* Seller Info Card */}
            {store && (
              <div className="mt-8 bg-neutral-100 p-4 rounded-lg flex items-center gap-4 border border-neutral-200/80">
                <img
                  src={store.logoUrl}
                  alt={`${store.name} logo`}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <p className="text-sm text-neutral-500">Sold by</p>
                  <Link
                    to={`/store/${store.slug}`}
                    className="font-semibold text-neutral-800 hover:text-primary transition-colors"
                  >
                    {store.name}
                  </Link>
                  {product.isVerified && (
                    <div className="flex items-center gap-1 text-green-600 text-xs mt-1">
                      <ShieldCheck size={14} /> Verified Seller
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20">
          <h2 className="font-display text-3xl font-bold text-neutral-800 mb-6">
            Customer Reviews
          </h2>
          {/* This would be dynamic in a real app */}
          <div className="space-y-6 border-t border-neutral-200 pt-6">
            <div className="flex gap-4">
              <img
                src="https://via.placeholder.com/48"
                alt="Reviewer"
                className="w-12 h-12 rounded-full"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Abebe B.</span>
                  <div className="flex">
                    {Array(5)
                      .fill(null)
                      .map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-secondary"
                          fill="currentColor"
                        />
                      ))}
                  </div>
                </div>
                <p className="text-neutral-600 mt-2">
                  Absolutely beautiful scarf! The quality is amazing and it's so
                  soft. A true piece of Ethiopian art. Highly recommended!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
