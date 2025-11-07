import React from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-neutral-200/80">
      <h2 className="font-display text-2xl font-bold text-neutral-800 text-center">
        Welcome Back
      </h2>
      <p className="text-center text-neutral-600 text-sm mt-2">
        Log in to continue to Yene Suk.
      </p>

      <form className="mt-8 space-y-6">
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
            id="email"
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
            id="password"
            required
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-sm transition-colors"
        >
          Log In
        </button>
      </form>

      <p className="text-center text-sm text-neutral-600 mt-6">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-primary hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
