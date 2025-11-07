import React from "react";
import { Star, ShieldCheck, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
const ProductCard = ({ product }) => {
  // Destructure for easier access
  const { imageUrl, category, name, price, seller, rating, city, isVerified } =
    product;

  // Create an array of stars for the rating
  const starRating = Array(5)
    .fill(null)
    .map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.round(rating) ? "text-secondary" : "text-neutral-300"
        }`}
        fill="currentColor"
      />
    ));

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="group bg-white rounded-lg shadow-md overflow-hidden border border-neutral-200/80 hover:shadow-xl transition-all duration-300">
        {/* Product Image */}
        <div className="relative">
          <img src={imageUrl} alt={name} className="w-full h-48 object-cover" />
          <div className="absolute top-2 left-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-neutral-800">
            {category}
          </div>
        </div>

        <div className="p-4">
          {/* Product Name */}
          <h3 className="font-display text-lg font-semibold text-neutral-800 truncate group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>

          {/* Seller Info */}
          <div className="flex items-center gap-2 mt-2">
            <span className="font-sans text-sm text-neutral-600">{seller}</span>
            {isVerified && (
              <ShieldCheck
                className="w-4 h-4 text-green-500"
                title="Verified Seller"
              />
            )}
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 mt-2 text-neutral-400">
            <MapPin size={14} />
            <span className="font-sans text-xs">{city}</span>
          </div>

          {/* Rating and Price */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-1">
              {starRating}
              <span className="text-sm text-neutral-500 ml-1">({rating})</span>
            </div>
            <p className="font-display text-xl font-bold text-primary">
              ${price.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
