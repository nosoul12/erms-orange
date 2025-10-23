"use client";

import Link from "next/link";
import { useState } from "react";

export default function Cart() {
  const [items, setItems] = useState([]);

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-10 text-center">
          Your <span className="text-orange-600">Cart</span>
        </h1>

        {items.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 text-center">
            <p className="text-gray-600 mb-6 text-lg">Your cart is empty.</p>
            <Link
              href="/reports"
              className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition"
            >
              Browse Reports
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">
                    Report Title
                  </h3>
                  <p className="text-gray-500 text-sm">Industry Category</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-orange-600 text-lg">$4,999</p>
                  <button className="text-red-500 text-sm hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Checkout Summary */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between mb-4 text-gray-700 text-lg">
                <span>Subtotal:</span>
                <span className="font-semibold">$4,999</span>
              </div>
              <button className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
