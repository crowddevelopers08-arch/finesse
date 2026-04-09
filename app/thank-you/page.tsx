"use client";

import React from "react";
import { CheckCircle, Home } from "lucide-react";
import Link from "next/link";
import Header from "@/components/header";

const ThankYouPage: React.FC = () => {
  return (
    <>
       <Header />
    <section className="flex flex-col items-center justify-center min-h-screen px-4 py-5 bg-black text-white text-center">
      {/* Icon */}
      <div className="mb-6">
        <CheckCircle className="w-20 h-20 text-[#cfb16b]" />
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4">
        Thank You for Reaching Out!
      </h1>

      {/* Message */}
      <p className="text-base md:text-lg text-gray-300 max-w-xl mb-6">
        We have successfully received your messages. Our team will get back to
        you within <span className="font-semibold text-[#cfb16b]">24 hours</span>.
        Meanwhile, feel free to explore more about our services.
      </p>

      {/* Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#cfb16b] text-black px-6 py-3 rounded-full font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
      >
        <Home className="w-5 h-5" />
        Back to Home
      </Link>

      {/* Footer */}
      <p className="mt-8 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Finesse Aesthetic. All rights reserved.
      </p>
    </section>
    </>
  );
};

export default ThankYouPage;
