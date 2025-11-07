import React from "react";
import { ArrowRight, Store } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="bg-neutral-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="text-center">
          {/* Tagline */}
          <p className="font-sans text-primary font-semibold">
            Smart Shopping. Real Trust. Local Impact.
          </p>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-800 mt-4 leading-tight">
            Ethiopia's Trusted Digital Marketplace
          </h1>

          {/* Subheading */}
          <p className="font-sans text-lg text-neutral-600 max-w-2xl mx-auto mt-6">
            Discover local treasures and shop with confidence. Yene Suk connects
            you with verified sellers through a secure, escrow-powered platform.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              Start Shopping
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-white text-neutral-800 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-200/60 border border-neutral-200 shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <Store className="w-5 h-5 text-primary" />
              Join as a Seller
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
