// app/dashboard/upgrade/page.jsx
"use client"
import React from "react";

const plans = [
  {
    title: "Free Plan",
    price: "₹0",
    features: [
      "Access to basic questions",
      "1 interview per day",
      "Limited feedback",
    ],
    buttonText: "Current Plan",
    disabled: true,
  },
  {
    title: "Pro Plan",
    price: "₹499 / month",
    features: [
      "Unlimited interview mocks",
      "AI-powered feedback",
      "Resume analyzer access",
      "Priority support",
    ],
    buttonText: "Upgrade to Pro",
    disabled: false,
  },
  {
    title: "Premium Plan",
    price: "₹899 / month",
    features: [
      "All Pro features",
      "Live mock interviews",
      "Personalized improvement plans",
      "Job referrals (coming soon)",
    ],
    buttonText: "Upgrade to Premium",
    disabled: false,
  },
];

export default function UpgradePage() {
  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-primary text-center mb-10">
        Upgrade Your Experience
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div key={index} className="border rounded-2xl p-6 shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800">{plan.title}</h2>
            <p className="text-2xl font-bold text-primary mt-2">{plan.price}</p>
            <ul className="mt-4 space-y-2 text-gray-700">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  ✅ {feature}
                </li>
              ))}
            </ul>
            <button
              className={`mt-6 w-full py-2 px-4 rounded-xl text-white ${
                plan.disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primary/90'
              }`}
              disabled={plan.disabled}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
