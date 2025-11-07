import React from "react";
import { ArrowRight, Store } from "lucide-react";
import ctaBackground from "../assets/cta-background.jpg"; // Import the image

const CTASection = () => {
  return (
    <section className="relative bg-neutral-800">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={ctaBackground}
          alt="An Ethiopian market scene with vibrant textiles"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-neutral-800/80"></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="text-center max-w-3xl mx-auto">
          {/* Section Header */}
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Ready to Join the Future of Ethiopian Commerce?
          </h2>
          <p className="mt-4 font-sans text-lg text-neutral-300">
            Whether you're looking for unique local products or want to grow
            your business online, Yene Suk is the place to start.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Explore the Marketplace
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300"
            >
              <Store className="w-5 h-5" />
              Apply to be a Seller
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
