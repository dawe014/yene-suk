import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "buyer", // Default role
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account created! \n" + JSON.stringify(formData, null, 2));

    // --- THE REDIRECTION LOGIC ---
    if (formData.role === "seller") {
      // If they are a seller, send them to the store creation page
      navigate("/create-store");
    } else {
      // If they are a buyer, send them to the marketplace
      navigate("/marketplace");
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-neutral-200/80">
      <h2 className="font-display text-2xl font-bold text-neutral-800 text-center">
        Create Your Account
      </h2>
      <p className="text-center text-neutral-600 text-sm mt-2">
        Join Ethiopia's trusted marketplace.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-neutral-700"
          >
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-neutral-700"
          >
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-neutral-700"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-neutral-700 mb-2">
            Register as a:
          </legend>
          <div className="grid grid-cols-2 gap-4">
            <label
              htmlFor="role-buyer"
              className="flex items-center p-3 border border-gray-300 rounded-md has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors cursor-pointer"
            >
              <input
                type="radio"
                id="role-buyer"
                name="role"
                value="buyer"
                checked={formData.role === "buyer"}
                onChange={handleChange}
                className="h-4 w-4 text-primary focus:ring-primary"
              />
              <span className="ml-3 text-sm font-medium text-neutral-800">
                Buyer
              </span>
            </label>
            <label
              htmlFor="role-seller"
              className="flex items-center p-3 border border-gray-300 rounded-md has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors cursor-pointer"
            >
              <input
                type="radio"
                id="role-seller"
                name="role"
                value="seller"
                checked={formData.role === "seller"}
                onChange={handleChange}
                className="h-4 w-4 text-primary focus:ring-primary"
              />
              <span className="ml-3 text-sm font-medium text-neutral-800">
                Seller
              </span>
            </label>
          </div>
        </fieldset>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-sm transition-colors"
        >
          Create Account
        </button>
      </form>

      <p className="text-center text-sm text-neutral-600 mt-6">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary hover:underline"
        >
          Log In
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
