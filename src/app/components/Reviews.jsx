"use client";

import { useState, useEffect } from "react";
import Carousel from "react-multi-carousel";
import dynamic from "next/dynamic";
import "react-multi-carousel/lib/styles.css";

// Correct import for ReactPlayer
const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center bg-gray-200 rounded-lg w-full h-full">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  ),
});

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
  tablet: { breakpoint: { max: 1024, min: 768 }, items: 2 },
  mobile: { breakpoint: { max: 768, min: 0 }, items: 1 },
};

const Reviews = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const videos = [
    "https://edufabrica.net/edufabadmin/videos/feedback.mp4",
    "https://edufabrica.net/edufabadmin/videos/feedback4.mp4",
    "https://edufabrica.net/edufabadmin/videos/feedback6.mp4",
    "https://edufabrica.net/edufabadmin/videos/feedback7.mp4",
    "https://edufabrica.net/edufabadmin/videos/video6.mp4",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-center text-[2.4rem] font-semibold mb-8 max-sm:text-[1.8rem]">
        Feedback of Students
      </h1>
      <Carousel
        swipeable
        draggable
        showDots
        responsive={responsive}
        ssr={false}
        infinite
        autoPlaySpeed={5000}
        keyBoardControl
        customTransition="all .5s"
        transitionDuration={500}
        containerClass="carousel-container"
        removeArrowOnDeviceType={["tablet", "mobile"]}
        dotListClass="custom-dot-list-style"
        itemClass="px-4"
      >
        {videos.map((video, index) => (
          <div key={index} className="relative flex justify-center">
            <div className="rounded-lg shadow-lg overflow-hidden max-w-[320px] w-full h-[450px] sm:h-[400px] md:h-[500px] lg:h-[600px] bg-gray-100">
              {isMounted && (
                <ReactPlayer
                  url={video}
                  width="100%"
                  height="100%"
                  controls
                  playing={false}
                  light={true} // Shows thumbnail if available, better UX
                  onError={(e) => console.error("Video error:", e, video)} // Log errors
                />
              )}
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Reviews;
