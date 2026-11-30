"use client";

import React, { useState } from "react";
import galleryImage from "@/app/Events/ImageGallery";
import galleryVideo from "../Events/VideoGallery";



const Gallery = () => {
  const [activeTab, setActiveTab] = useState("Images");

  return (
    <>
      <div className="h-[30vh] p-6 bg-[#101828] flex justify-center items-end">
        <h1 className="text-center text-white text-4xl">Gallery</h1>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-4 my-6">
        {["Images", "Videos"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-lg font-medium cursor-pointer ${
              activeTab === tab
                ? "bg-blue-800 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="w-[90%] m-auto grid py-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {activeTab === "Images" &&
          galleryImage.map((item, index) => (
            <div key={index}>
              <img
                src={item.image}
                alt="not found"
                className="w-full h-[40vh] object-cover rounded-t-lg border-2 border-blue-950"
              />
              <h2 className="text-center text-lg mt-2 font-semibold">
                {item.place}
              </h2>
            </div>
          ))}

        {activeTab === "Videos" &&
          galleryVideo.map((item, index) => (
            <div key={index} className="aspect-video">
              <video
                src={item.video}
                className="w-full h-full  rounded-lg border-2 border-blue-950"
                controls
              ></video>
              <h2 className="text-center text-lg mt-2 font-semibold">
                {item.place}
              </h2>
            </div>
          ))}
      </div>

  

    </>
  );
};

export default Gallery;
