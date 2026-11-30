"use client";

import React, { useState, useEffect } from "react";
import { BiMenuAltLeft } from "react-icons/bi";
import Link from "next/link";
import Enquery_Form from "./Enquery_Form";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [onlineTrainingOpen, setOnlineTrainingOpen] = useState(false);

  const toggleDrawer = () => setIsOpen(!isOpen);
  const closeDrawer = () => setIsOpen(false);
  const toggleOnlineTraining = () => setOnlineTrainingOpen(!onlineTrainingOpen);

  const [autoPopup, setAutoPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAutoPopup(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Menu Button */}
      <button
        aria-label="Open menu"
        className="fixed top-12 right-10 bg-[#143D60] text-white w-12 h-12 max-sm:w-10 max-sm:h-10 flex items-center justify-center rounded-full z-50 hover:cursor-pointer"
        onClick={toggleDrawer}
      >
        <BiMenuAltLeft size={24} />
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity ${
          isOpen ? "block" : "hidden"
        }`}
        onClick={closeDrawer}
      ></div>

      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[#F2EFE7] shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          aria-label="Close menu"
          className="absolute top-4 left-4 text-xl font-bold hover:cursor-pointer"
          onClick={closeDrawer}
        >
          &times;
        </button>

        {/* Drawer Header */}
        <div className="top-head p-4 text-end text-xl font-semibold border-b border-gray-200 bg-white">
          Ethical Edufabrica
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col p-4 space-y-2 text-[#143D60] font-semibold">
          <Link
            href="/"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Home
          </Link>
          <Link
            href="/upcoming-events"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Upcoming Events
          </Link>
          <Link
            href="/past_events"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Past Events
          </Link>

          {/* Online Training Dropdown */}
          <div className="text-left">
            <button
              onClick={toggleOnlineTraining}
              className="w-full text-left hover:bg-gray-100 px-2 py-1 rounded"
            >
              Online Training {onlineTrainingOpen ? "▲" : "▼"}
            </button>
            {onlineTrainingOpen && (
              <div className="ml-4 mt-1 flex flex-col space-y-1 text-black">
                <Link
                  href="/technical-training"
                  onClick={toggleDrawer}
                  className="hover:bg-gray-100 px-2 py-1 rounded"
                >
                  Technical
                </Link>
                <Link
                  href="/biology-training"
                  onClick={toggleDrawer}
                  className="hover:bg-gray-100 px-2 py-1 rounded"
                >
                  Biological
                </Link>
                <Link
                  href="/astrophysics-training"
                  onClick={toggleDrawer}
                  className="hover:bg-gray-100 px-2 py-1 rounded"
                >
                  Astronomy
                </Link>
              
              </div>
            )}
          </div>

          <Link
            href="/industrial_training"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Industrial Training
          </Link>
         
          <Link
            href="/aboutpage"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            About Us
          </Link>
         
        
          <Link
            onClick={toggleDrawer}
            href="/edufabrica-gallery"
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Gallery
          </Link>

         
          <Link
            href="/Our_Accrediation"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Our Accreditation
          </Link>
          <Link
            href="/student-verification"
            onClick={toggleDrawer}
            className="hover:bg-gray-100 px-2 py-1 rounded"
          >
            Certificate Verification
          </Link>
        </div>
      </div>

      {autoPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      
          {/* Form */}
          <div className="lg:w-[40%] max-md:w-[60%] overflow-y-auto max-h-[80vh] pt-6 sm:pt-8 max-sm:w-[95%]">
            <button
              onClick={() => setAutoPopup(false)}
              aria-label="Close Popup"
              className="absolute top-3 right-3 text-4xl sm:text-3xl font-bold text-white hover:text-red-500 transition"
            >
              ×
            </button>
            <Enquery_Form />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
