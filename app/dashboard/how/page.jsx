// app/dashboard/how/page.jsx
"use client"
import React from "react";

export default function HowItWorks() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-primary mb-6">How It Works</h1>

      <ol className="space-y-6 list-decimal list-inside text-lg text-gray-700">
        <li>
          <strong>Create an Interview:</strong> Go to the dashboard and click on "New Interview". Provide your job role ,tech stack and experience level.
        </li>
        <li>
          <strong>Generate Questions:</strong> Our AI generates questions based on your job role using advanced LLM models.
        </li>
        <li>
          <strong>Practice & Respond:</strong> Read each question and record or type your answers for self-practice.
        </li>
        <li>
          <strong>Get Feedback:</strong> Review your responses or get AI-powered feedback (if integrated).
        </li>
        <li>
          <strong>Track Progress:</strong> Use the dashboard to track which areas you’ve improved or need to focus on.
        </li>
      </ol>

      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-2">Need Help?</h2>
        <p className="text-gray-600">
          If you have any questions, feel free to reach out via the support tab or contact us at <span className="text-blue-600 underline cursor-pointer">support@aiinterviewmocker.com</span>.
        </p>
      </div>
    </div>
  );
}
