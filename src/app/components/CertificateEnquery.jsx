'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import icon from "@/app/assests/Certificate_Enquiry.png";

const CertificateEnquery = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Trigger Button - Bottom Left */}
     <a href="https://wa.me/+918851511613" target='_blank' rel="noopener noreferrer'">

     
      <div className="fixed bottom-40 left-0 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group flex items-center justify-center w-56 h-12 rounded-2xl rounded-r-full shadow-2xl bg-[#ffffff]  hover:scale-110 transition-transform duration-200 focus:outline-none"
          aria-label="Certificate Enquiry"
        >
          <Image
            src={icon}
            alt="Certificate Enquiry"
            width={600}
            height={500}
            className="object-cover w-52 h-12"
          />
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-60" />
        </button>

        {/* Popup Card */}
      
      </div>
       </a>

      {/* Backdrop (optional, closes popup on outside click) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default CertificateEnquery;