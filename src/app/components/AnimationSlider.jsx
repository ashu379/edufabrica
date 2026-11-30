"use client";

import React, { useState } from "react";

const Animation_Slider = () => {
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const videoSources = {
    desktop: "https://edufabrica.net/edufabadmin/videos/Slider.mp4",
    tablet: "https://edufabrica.net/edufabadmin/videos/tab_slider.mp4",
    mobile: "https://edufabrica.net/edufabadmin/videos/mobile_slider.mp4",
  };

  return (
    <div className="relative w-full overflow-hidden bg-black">
      
      {/* Desktop */}
      <div className="hidden lg:block h-[82vh]">
        <video
          className="w-full h-full object-cover"
          src={videoSources.desktop}
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
      </div>

      {/* Tablet */}
      <div className="hidden md:block lg:hidden h-[82vh]">
        <video
          className="w-full h-full object-contain"
          src={videoSources.tablet}
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
      </div>

      {/* Mobile */}
      <div className="block md:hidden h-[80vh]">
        <video
          className="w-full h-full object-contain"
          src={videoSources.mobile}
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
      </div>

      {/* Mute / Unmute Button */}
      <button
        onClick={toggleMute}
        className="absolute z-10 bg-white/90 hover:bg-white text-black px-4 py-2 rounded-md shadow-lg transition-all duration-200 bottom-6 right-6"
      >
        {isMuted ? "🔇 Unmute" : "🔊 Mute"}
      </button>
    </div>
  );
};

export default Animation_Slider;
