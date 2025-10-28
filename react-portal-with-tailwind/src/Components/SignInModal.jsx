import React from "react";
import { createPortal } from "react-dom";

export default function SignInModal({ isOpen, setIsOpen }) {
  return (
    createPortal(
      <div
      onClick={() => setIsOpen(false)}
      className={`fixed inset-0 items-center justify-center bg-black/50 z-50 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fadeIn"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Welcome Back
        </h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div className="flex justify-between items-center mt-6">
          <button
            className="cursor-pointer px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            Cancel
          </button>
          <button className="cursor-pointer px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium shadow-md transition">
            Sign In
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Don't have an account?{" "}
          <span className="text-blue-500 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </div>,
    document.getElementById("portal")
    )
  );
}
