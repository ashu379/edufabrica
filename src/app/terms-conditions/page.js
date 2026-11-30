import React from 'react'

export const metadata = {
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/terms-conditions/",
  },
};



const TermsConditions = () => {
  return (
    <>
   <div className='Privacy h-[30vh] flex justify-center items-end'>

                <h1 className='w-[100%] text-center bo font-semibold bg-[#ffffffb3] text-4xl p-2'>Terms and Conditions</h1>
            </div>   
    <div className="max-w-6xl mx-auto p-6 shadow-2xl bg-white rounded-2xl mt-10 mb-20 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-center max-sm:text-xl">Terms and Conditions – Ethical Edufabrica Pvt. Ltd.</h1>

      <p className="mb-6">
        By registering, enrolling, or participating in any event, workshop, course, or service offered by Edufabrica
        (online or offline), you agree to be bound by these Terms and our Privacy Policy.
      </p>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
        <p>
          By accessing our website, registering for any program, or engaging with our content or services, you
          acknowledge and agree: That you have read, understood, and agreed to comply with these Terms. That you are of
          legal age to enter into a binding agreement.
        </p>
        <p className="mt-2 font-medium">Note: If you are registering on behalf of a minor or third party, you take full responsibility for their compliance with these Terms.</p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">2. Description of Services</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Online and offline workshops, internships, training programs, and webinars in association with reputed institutions (e.g., IITs, AIIMS, IISc Bangalore, etc.).</li>
          <li>Certified training in various domains including AI, Data Science, Ethical Hacking, Clinical Research, Pharmacovigilance, etc.</li>
          <li>Career mentorship, live project-based learning, and academic-industry bridging sessions.</li>
          <li>Services may vary in format, duration, trainers, and content. Edufabrica reserves the right to change or update any offerings at its sole discretion.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">3. User Responsibilities</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Provide accurate and complete registration information.</li>
          <li>Do not share your access credentials with others.</li>
          <li>Maintain respectful and professional conduct during sessions.</li>
          <li>Do not record, distribute, or reproduce any session content without written consent.</li>
          <li>Use learning resources only for personal education, not for commercial purposes.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">4. Fees and Payment</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>All fees must be paid in full before participation.</li>
          <li>Fees are non-refundable, except as per our Refund and Cancellation Policy.</li>
          <li>We accept UPI, Credit/Debit Card, Net Banking, etc.</li>
          <li>Edufabrica is not responsible for third-party transaction failures or charges.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">5. Certificates and Recognition</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Certificates are issued only upon successful completion and evaluation (if applicable).</li>
          <li>Hard copy certificates may involve courier/handling charges.</li>
          <li>Edufabrica may withhold certificates for misconduct, plagiarism, or incomplete participation.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">6. Code of Conduct</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Attend sessions punctually and actively engage.</li>
          <li>Avoid harassment, abuse, or disrespect towards peers or staff.</li>
          <li>No unauthorized promotions or sales during events.</li>
          <li>Offline participants must follow host institution’s decorum.</li>
          <li>Violation may result in expulsion without refund.</li>
        </ul>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">7. Intellectual Property Rights</h2>
        <p>
          All shared content is the property of Edufabrica or licensed partners. You are granted a limited, non-exclusive license for personal learning only. Any reproduction or distribution without permission is prohibited.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">8. Privacy and Data Protection</h2>
        <p>
          By registering, you consent to the collection and use of personal data as per our Privacy Policy. Data may be shared with academic/industry partners for training/certification purposes. Edufabrica will not sell your personal data.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">9. Disclaimer of Warranties</h2>
        <p>
          Edufabrica aims for accurate content but does not guarantee error-free or uninterrupted services. We are not liable for issues due to technical failures, third-party errors, or external factors.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">10. Limitation of Liability</h2>
        <p>
          Edufabrica is not liable for indirect or consequential damages. Our total liability will not exceed the amount paid for the specific program.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">11. Third-Party Links and Collaborations</h2>
        <p>
          Edufabrica may include links or references to third-party platforms. We are not responsible for their content or policies.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">12. Modifications and Updates</h2>
        <p>
          Edufabrica reserves the right to change these Terms at any time. Continued use after changes means you accept the updated terms.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">13. Governing Law and Jurisdiction</h2>
        <p>
          These Terms are governed by Indian law. Disputes will be subject to the courts of Delhi, India.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-2">14. Contact Information</h2>
        <p>
          Ethical Edufabrica Pvt. Ltd.<br />
          Email: info@edufabrica.net<br />
          Phone: +91-9354823927 | +91-1147041565<br />
          Website: <a href="https://www.edufabrica.net" className="text-blue-600 underline" target="_blank" rel="noreferrer">www.edufabrica.net</a>
        </p>
      </div>

      <p className="mt-6 text-sm italic text-center">
        By continuing to use Edufabrica’s services, you signify your understanding and agreement to these Terms and Conditions.
      </p>
    </div>
    </>
  )
}

export default TermsConditions


