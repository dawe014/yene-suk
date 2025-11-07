import React from "react";
import { ShieldCheck, UserCheck, Banknote, Package, Smile } from "lucide-react";

// Data for the escrow process steps
const escrowSteps = [
  {
    icon: <Banknote className="w-10 h-10 text-primary" />,
    title: "1. Buyer Pays Yene Suk",
    description:
      "You purchase an item and pay through our secure platform. Your money is held in a protected escrow account, not sent to the seller yet.",
  },
  {
    icon: <Package className="w-10 h-10 text-primary" />,
    title: "2. Seller Ships the Order",
    description:
      "We notify the seller that your payment is secure. They then ship the item to you with confidence.",
  },
  {
    icon: <Smile className="w-10 h-10 text-primary" />,
    title: "3. Buyer Confirms Delivery",
    description:
      "Once you receive your item and confirm that it matches the description, you mark the order as complete on your dashboard.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "4. Yene Suk Releases Payment",
    description:
      "Only after you confirm satisfaction do we release the funds to the seller. This ensures you get exactly what you paid for.",
  },
];

const TrustAndEscrowPage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-neutral-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShieldCheck className="mx-auto w-16 h-16 text-primary" />
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-neutral-800">
            Shop with Absolute Confidence
          </h1>
          <p className="mt-4 font-sans text-lg text-neutral-600 max-w-3xl mx-auto">
            At Yene Suk, your security is our top priority. Our escrow system
            and verified seller program are designed to protect every
            transaction from start to finish.
          </p>
        </div>
      </section>

      {/* Escrow Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-800">
              How Our Escrow System Protects You
            </h2>
            <p className="mt-4 font-sans text-lg text-neutral-600">
              Every payment is held securely by us until your order is
              successfully delivered.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {escrowSteps.map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
                  {step.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-neutral-800">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-neutral-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer & Seller Protection Section */}
      <section className="bg-neutral-100 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Buyer Protection */}
            <div>
              <UserCheck className="w-12 h-12 text-primary mb-4" />
              <h3 className="font-display text-3xl font-bold text-neutral-800">
                Complete Buyer Protection
              </h3>
              <p className="mt-4 text-neutral-600">
                If your item doesn't arrive or is significantly different from
                its description, we've got your back. We will help mediate with
                the seller, and if the issue isn't resolved, you will receive a
                full refund.
              </p>
              <ul className="mt-4 space-y-2 text-neutral-700 list-disc list-inside">
                <li>Secure payments held in escrow.</li>
                <li>Guaranteed refund for incorrect items.</li>
                <li>A dedicated dispute resolution team.</li>
              </ul>
            </div>
            {/* Verified Sellers */}
            <div>
              <UserCheck className="w-12 h-12 text-secondary mb-4" />
              <h3 className="font-display text-3xl font-bold text-neutral-800">
                A Community of Verified Sellers
              </h3>
              <p className="mt-4 text-neutral-600">
                We don't just let anyone sell on Yene Suk. Our team verifies
                sellers to ensure they are legitimate local businesses and
                creators. Look for the 'Verified' badge on product pages to shop
                from our most trusted sellers.
              </p>
              <ul className="mt-4 space-y-2 text-neutral-700 list-disc list-inside">
                <li>Identity and business verification process.</li>
                <li>Community-based rating and review system.</li>
                <li>Commitment to high-quality, authentic products.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrustAndEscrowPage;
