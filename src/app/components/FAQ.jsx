"use client";

import { useState } from "react";
import Link from "next/link";

export default function FAQ({ faqs =[]}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg bg-white shadow-sm"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className={`w-full px-6 py-4 flex justify-between items-center text-left transition-colors ${
              activeIndex === index
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-50"
            }`}
            aria-expanded={activeIndex === index}
          >
            {/* SEO-friendly heading */}
            <h3 className="text-lg font-medium">{faq.question}</h3>
            <span className="text-2xl font-bold">
              {activeIndex === index ? "−" : "+"}
            </span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "max-h-96 p-6" : "max-h-0 px-6"
            }`}
          >
            <p className="text-gray-700 leading-relaxed mb-3">
              {faq.answer}
            </p>

            {/* Internal link for SEO
            <Link
              href={faq.link}
              className="text-blue-600 font-medium hover:underline"
            >
              Learn more →
            </Link> */}
          </div>
        </div>
      ))}
    </div>
  );
}
