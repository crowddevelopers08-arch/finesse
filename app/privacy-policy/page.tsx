"use client";

import React from "react";
import { Phone } from "lucide-react";
import Header from "@/components/header";
import FooterSection from "@/components/footer";

const PrivacyPolicy: React.FC = () => {
  return (
    <>
    <Header />
    <section className="w-full max-w-4xl mx-auto px-4 py-6 text-gray-800 leading-relaxed">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-black">
        Privacy Policy
      </h1>

      {/* Intro */}
      <p className="mb-6 text-base md:text-lg text-gray-700">
        At{" "}
        <span className="font-semibold text-[#cfb16b]">Finesse Aesthetic</span>,
        we are committed to protecting your privacy. This Privacy Policy
        explains how we collect, use, and safeguard your personal information
        when you interact with us.
      </p>

      {/* 1. Information We Collect */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        1. Information We Collect
      </h2>
      <p className="mb-3 text-gray-700">
        When you fill out a form on our website, we collect the following
        details:
      </p>
      <ul className="list-disc ml-6 mb-6 space-y-1 text-gray-800">
        <li>Full Name</li>
        <li>Mobile Number</li>
        <li>Email Address</li>
        <li>Pincode</li>
        <li>Chosen Service or Solution</li>
      </ul>

      {/* 2. How We Use Your Information */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        2. How We Use Your Information
      </h2>
      <p className="mb-3 text-gray-700">We use your information to:</p>
      <ul className="list-none space-y-2 mb-6 text-gray-800">
        <li>✓ Contact you within <strong>24 hours</strong> regarding your inquiry.</li>
        <li>✓ Provide personalized recommendations and solutions.</li>
        <li>✓ Improve our services and enhance your experience.</li>
        <li>✓ Send important updates or promotional offers (only with your consent).</li>
      </ul>

      {/* 3. Data Protection & Security */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        3. Data Protection & Security
      </h2>
      <p className="mb-6 text-gray-700">
        We implement strict security measures to protect your personal data from
        unauthorized access, misuse, or disclosure. Your information is stored
        securely and is <strong>never shared or sold</strong> to third parties.
      </p>

      {/* 4. Third-Party Services */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        4. Third-Party Services
      </h2>
      <p className="mb-6 text-gray-700">
        We may use third-party tools for analytics or marketing, but your
        personal data is never shared without your explicit consent.
      </p>

      {/* 5. Your Rights & Choices */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        5. Your Rights & Choices
      </h2>
      <p className="mb-3 text-gray-700">You have the right to:</p>
      <ul className="list-disc ml-6 mb-6 space-y-1 text-gray-800">
        <li>Request access to your data.</li>
        <li>Correct or update your information.</li>
        <li>Opt out of promotional communications at any time.</li>
      </ul>

      {/* 6. Contact Us */}
      <h2 className="text-xl font-semibold mb-3 text-[#cfb16b]">
        6. Contact Us
      </h2>
      <p className="mb-3 text-gray-700">
        For any questions or concerns about your privacy, please reach out to us
        at:
      </p>
      <div className="flex items-center gap-2 text-[#cfb16b] font-semibold text-lg mb-6">
        <Phone className="w-5 h-5" />
        <span className="text-black">+91 7305078046</span>
      </div>

      {/* Footer */}
      <p className="text-sm text-gray-600">
        By using our website, you agree to this Privacy Policy. We may update it
        from time to time, so please check back periodically.
      </p>
    </section>
    </>
  );
};

export default PrivacyPolicy;
