import Header from '@/components/header';
import React from 'react';

const TermsAndConditions: React.FC = () => {
  const goldColor = '#cfb16b';
  
  return (
    <>
      <Header />
      <div className="min-h-screen bg-black py-4 sm:py-6 lg:py-8 px-3 sm:px-4 lg:px-8">
        <div className="max-w-4xl mx-auto bg-black rounded-lg border border-[#cfb16b] overflow-hidden">
          {/* Header */}
          <div 
            className="px-4 py-6 sm:px-6 sm:py-8"
            style={{ backgroundColor: goldColor }}
          >
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black text-center">
              Terms & Conditions
            </h1>
            <p className="text-black text-center mt-2 sm:mt-3 text-sm sm:text-base opacity-80">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {/* Content */}
          <div className="px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
            {/* Introduction */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                1. Introduction
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                Welcome to Finesse Aesthetic. These Terms and Conditions govern 
                your use of our promotional offer for skin consultation services 
                at ₹199. By booking a consultation, you agree to be bound by 
                these terms.
              </p>
            </section>

            {/* Consultation Offer */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                2. Consultation Offer Details
              </h2>
              <div 
                className="border-l-4 p-3 sm:p-4 mb-3 sm:mb-4"
                style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.1)' }}
              >
                <p className="font-semibold text-sm sm:text-base" style={{ color: goldColor }}>
                  Limited Time Offer: ₹199 Skin Consultation
                </p>
              </div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Original consultation price: ₹500</li>
                <li>Discounted price: ₹199 (60% discount)</li>
                <li>Offer valid for limited time only</li>
                <li>Limited slots available per day</li>
                <li>Consultation includes detailed skin analysis and customized treatment plan</li>
                <li>No hidden charges or obligations</li>
              </ul>
            </section>

            {/* Eligibility */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                3. Eligibility
              </h2>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Must be 18 years or older to book consultation</li>
                <li>Valid for new only</li>
                <li>One consultation per person per promotional period</li>
                <li>Consultation must be conducted at our Chennai clinic</li>
              </ul>
            </section>

            {/* Booking & Cancellation */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                4. Booking & Cancellation Policy
              </h2>
              <div 
                className="border-l-4 p-3 sm:p-4 mb-3 sm:mb-4"
                style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.1)' }}
              >
                <p className="font-semibold text-sm sm:text-base" style={{ color: goldColor }}>
                  Important: Consultation fee is non-refundable
                </p>
              </div>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Booking confirmation is subject to slot availability</li>
                <li>Rescheduling must be done 24 hours in advance</li>
                <li>No-shows will not be eligible for refunds or rescheduling</li>
                <li>Finesse Aesthetic reserves the right to cancel or reschedule consultations</li>
              </ul>
            </section>

            {/* Services */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                5. Services Included
              </h2>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Detailed skin analysis by certified dermatologists</li>
                <li>Customized treatment plan</li>
                <li>Explanation of root cause of skin concerns</li>
                <li>Clear explanation of treatment options</li>
                <li>Professional medical advice</li>
              </ul>
              <div 
                className="border-l-4 p-3 sm:p-4 mt-3 sm:mt-4"
                style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.1)' }}
              >
                <p className="text-sm sm:text-base" style={{ color: goldColor }}>
                  <strong>Note:</strong> Consultation fee covers assessment only. 
                  Any additional treatments or procedures will be charged separately 
                  and will require separate consent.
                </p>
              </div>
            </section>

            {/* Medical Disclaimer */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                6. Medical Disclaimer
              </h2>
              <div 
                className="border-l-4 p-3 sm:p-4"
                style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.1)' }}
              >
                <p className="font-semibold mb-2 text-sm sm:text-base" style={{ color: goldColor }}>
                  Important Medical Information:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm sm:text-base" style={{ color: goldColor }}>
                  <li>Results may vary from person to person</li>
                  <li>Consultation does not guarantee specific results</li>
                  <li>Treatment recommendations are based on professional assessment</li>
                  <li>Clients should follow medical advice as prescribed</li>
                  <li>In case of medical emergency, contact emergency services immediately</li>
                </ul>
              </div>
            </section>

            {/* Privacy Policy */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                7. Privacy & Data Protection
              </h2>
              <p className="text-gray-300 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                We are committed to protecting your privacy and personal information 
                in compliance with applicable data protection laws.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Personal information collected for consultation purposes only</li>
                <li>Medical information kept confidential</li>
                <li>Photos may be taken for medical records with consent</li>
                <li>We do not share personal data with third parties without consent</li>
                <li>You may request data deletion as per applicable laws</li>
              </ul>
            </section>

            {/* Limitations */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                8. Limitations of Liability
              </h2>
              <ul className="list-disc list-inside text-gray-300 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>Finesse Aesthetic is not liable for individual skin reactions</li>
                <li>We are not responsible for client non-compliance with advice</li>
                <li>Liability limited to consultation fee amount</li>
                <li>Not liable for circumstances beyond our control</li>
              </ul>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                9. Intellectual Property
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                All content, including treatment plans, analysis methods, and 
                clinic materials are intellectual property of Finesse Aesthetic 
                and may not be reproduced without permission.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                10. Governing Law & Jurisdiction
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                These terms are governed by the laws of India. Any disputes shall 
                be subject to the exclusive jurisdiction of courts in Chennai, Tamil Nadu.
              </p>
            </section>

            {/* Contact Information */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                11. Contact Information
              </h2>
              <div 
                className="p-4 sm:p-6 rounded-lg border"
                style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.05)' }}
              >
                <h3 className="font-semibold mb-2 text-sm sm:text-base" style={{ color: goldColor }}>Finesse Aesthetic</h3>
                <p className="text-gray-300 text-sm sm:text-base">Chennai Clinic Address</p>
                <p className="text-gray-300 text-sm sm:text-base">Phone: +91 7200189282</p>
                <p className="text-gray-300 text-sm sm:text-base break-words">Website: https://www.finesseaestheticchennai.in/</p>
              </div>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                style={{ color: goldColor }}
              >
                12. Changes to Terms
              </h2>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                We reserve the right to modify these terms at any time. Continued 
                use of our services constitutes acceptance of updated terms.
              </p>
            </section>

            {/* Acceptance */}
            <section 
              className="border rounded-lg p-4 sm:p-6"
              style={{ borderColor: goldColor, backgroundColor: 'rgba(207, 177, 107, 0.1)' }}
            >
              <h2 
                className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-center"
                style={{ color: goldColor }}
              >
                Acceptance of Terms
              </h2>
              <p className="text-center text-sm sm:text-base" style={{ color: goldColor }}>
                By booking a consultation at Finesse Aesthetic, you acknowledge 
                that you have read, understood, and agree to be bound by these 
                Terms and Conditions.
              </p>
            </section>
          </div>

          {/* Footer */}
          <div 
            className="px-4 sm:px-6 py-3 sm:py-4 border-t"
            style={{ borderColor: goldColor }}
          >
            <p 
              className="text-center text-xs sm:text-sm"
              style={{ color: goldColor }}
            >
              © {new Date().getFullYear()} Finesse Aesthetic. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;