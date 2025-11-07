import React from "react";
import {
  Search,
  GitCompareArrows,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <Search className="w-10 h-10 text-primary" />,
    title: "Find & Compare",
    description:
      "Browse thousands of products, compare prices, and read verified reviews from real buyers.",
  },
  {
    number: "02",
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Pay Securely via Escrow",
    description:
      "Your payment is held securely by Yene Suk. The seller doesn't get paid until you approve.",
  },
  {
    number: "03",
    icon: <PackageCheck className="w-10 h-10 text-primary" />,
    title: "Receive & Confirm",
    description:
      "The seller ships your order. Once you receive it and are happy, you confirm delivery on our platform.",
  },
  {
    number: "04",
    icon: <GitCompareArrows className="w-10 h-10 text-primary" />,
    title: "Payment is Released",
    description:
      "Only after your confirmation do we release the payment to the seller. Simple, safe, and secure.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="bg-neutral-100 py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-800">
            A Secure & Simple Process
          </h2>
          <p className="mt-4 font-sans text-lg text-neutral-600">
            Our 4-step escrow process ensures you get exactly what you paid for,
            every single time.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative mt-16">
          {/* The connecting line - visible only on large screens */}
          <div
            className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-neutral-200"
            style={{ transform: "translateY(-50%)" }}
          ></div>

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative p-6 bg-white rounded-lg shadow-md border border-neutral-200/80 text-center"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-white w-10 h-10 flex items-center justify-center rounded-full font-bold font-display">
                  {step.number}
                </div>
                {/* Icon */}
                <div className="mt-6 flex justify-center">{step.icon}</div>
                {/* Title */}
                <h3 className="mt-5 font-display text-xl font-semibold text-neutral-800">
                  {step.title}
                </h3>
                {/* Description */}
                <p className="mt-2 font-sans text-neutral-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
