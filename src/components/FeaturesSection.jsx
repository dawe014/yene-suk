import React from "react";
import { Sparkles, ShieldCheck, Store, Banknote } from "lucide-react";

// Feature data - easy to add or modify features here
const features = [
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "AI-Powered Discovery",
    description:
      "Our smart search helps you find exactly what you need, with recommendations tailored just for you.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Escrow-Based Payments",
    description:
      "Shop with complete peace of mind. Your payment is held securely until you confirm you've received your order.",
  },
  {
    icon: <Store className="w-8 h-8 text-primary" />,
    title: "Verified Local Sellers",
    description:
      "We connect you with trusted local shops and creators, building a community of reliable digital trade.",
  },
  {
    icon: <Banknote className="w-8 h-8 text-primary" />,
    title: "Digital Storefronts",
    description:
      "Empowering local businesses to thrive online with easy-to-manage digital shops for everyone.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-800">
            Why Shop with Yene Suk?
          </h2>
          <p className="mt-4 font-sans text-lg text-neutral-600">
            We've built a marketplace centered on trust, convenience, and
            supporting local businesses.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                {feature.icon}
              </div>
              {/* Title */}
              <h3 className="mt-6 font-display text-xl font-semibold text-neutral-800">
                {feature.title}
              </h3>
              {/* Description */}
              <p className="mt-2 font-sans text-neutral-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
