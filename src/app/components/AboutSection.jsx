"use client";

import Link from "next/link";
import Image from "next/image"; // Add this import for optimized images
import img from "../assests/Ethical1.png"; // Corrected path (assuming 'assets' is the folder)

const AboutSection = () => {
  return (
    <>
      <div className="w-full flex flex-col md:flex-row justify-center items-center gap-8 p-4 md:p-8 md:min-h-[90vh]">
        {/* Left Image Section */}
        <div className="w-full md:w-1/2 lg:w-2/5 max-w-[600px] relative"> {/* Added relative for fill */}
          <Image
             src={img}
             alt="Edufabrica overview"   
            sizes="(max-width: 600px) 100vw, 600px"
            className="rounded-2xl shadow-2xl object-cover"
            priority
          />
        </div>

        {/* Right side content */}
        <div className="w-full md:w-1/2 lg:w-2/5 max-w-[600px] border border-gray-200 p-6 md:p-8 rounded-2xl flex flex-col gap-6 bg-white shadow-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            ABOUT US
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            Edufabrica is a leading training company in India, offering
            industry-recognized certifications and career-focused workshops
            across Delhi and beyond in collaboration with top colleges.
            Specializing in high-demand technological courses, we provide
            training programs certified by top brands. Over the past year,
            Edufabrica has become synonymous with quality training, empowering
            students and professionals with the skills they need to succeed.
          </p>

          <Link
            href="/aboutpage" // ✅ Set your actual route
            className="w-full sm:w-40 px-6 py-3 border border-[#A0C878] rounded-2xl text-center font-medium text-black hover:bg-[#A0C878] hover:text-black transition-colors duration-300"
          >
            Read More
          </Link>
        </div>
      </div>
    </>
  );
};

export default AboutSection;