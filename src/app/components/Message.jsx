"use client";

import React, { useState, useEffect, useRef } from "react";
import { MdMail, MdPhone, MdSupportAgent, MdClose } from "react-icons/md";
import { FaWhatsapp, FaCopy, FaCheck } from "react-icons/fa";

const Message = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState({ phone: false, email: false });
  const copyTimeoutRef = useRef(null);

  const contactInfo = {
    email: "info@edufabrica.net",
    phone: "+917354917003", 
    whatsapp: "+917354917003", 
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied((prev) => ({ ...prev, [type]: true }));
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => {
        setCopied((prev) => ({ ...prev, [type]: false }));
      }, 2000);
    });
  };

  const sendEmail = () => {
    window.open(`mailto:${contactInfo.email}`);
  };

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);
  return (
    <>
      {/* Floating Support Button */}
      <div className="fixed bottom-4 sm:bottom-10 right-2 sm:right-5 z-[100] flex flex-col items-end">
        <div
          onClick={() => setOpen(true)}
          className="cursor-pointer bg-[#162556] rounded-full shadow-lg p-3 sm:p-4 hover:shadow-xl transition flex items-center gap-2 sm:gap-3"
          aria-label="Open support popup"
        >
          <MdSupportAgent className="w-6 h-6 sm:w-7 sm:h-7 text-white flex-shrink-0" />
          <p className="text-sm sm:text-[1.1rem] text-white font-medium whitespace-nowrap">
            Support
          </p>
        </div>
      </div>

      {/* Popup */}
      {open && (
        <div
          className="fixed bottom-16 sm:bottom-22 right-4 sm:right-8 z-[99]"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-xl shadow-xl max-w-sm w-full p-3 sm:p-4 m-1 relative transform transition-transform duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 sm:top-3 right-2 sm:right-3 text-gray-500 hover:text-gray-800"
              aria-label="Close support popup"
            >
              <MdClose size={20} />
            </button>

            <h2 className="text-base sm:text-lg font-semibold mb-3">
              Need Help?
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Reach out to <span className="font-medium">Edufabrica Team</span>{" "}
              for help setting up the Student Registration Form.
            </p>

            {/* Email Section */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 flex-wrap">
              <MdMail className="text-red-500 flex-shrink-0" size={18} />
              <button
                onClick={sendEmail}
                className="text-xs bg-blue-500 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded hover:bg-blue-600 transition"
              >
                {contactInfo.email}
              </button>
              <button
                onClick={() => copyToClipboard(contactInfo.email, "email")}
                className="text-xs bg-gray-200 text-gray-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded hover:bg-gray-300 flex items-center gap-1"
              >
                {copied.email ? <FaCheck size={12} /> : <FaCopy size={12} />}
                {copied.email ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* Phone Section */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 flex-wrap">
              <MdPhone className="text-green-500 flex-shrink-0" size={18} />
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-xs bg-green-500 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded hover:bg-green-600 transition"
              >
                +917354917003
              </a>
              <button
                onClick={() => copyToClipboard(contactInfo.phone, "phone")}
                className="text-xs bg-gray-200 text-gray-700 px-2 sm:px-3 py-1 sm:py-1.5 rounded hover:bg-gray-300 flex items-center gap-1"
              >
                {copied.phone ? <FaCheck size={12} /> : <FaCopy size={12} />}
                {copied.phone ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* WhatsApp Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              <FaWhatsapp className="text-green-600 flex-shrink-0" size={18} />
              <a
                href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-blue-600 hover:underline cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Message;
