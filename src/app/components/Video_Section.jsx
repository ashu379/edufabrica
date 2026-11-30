import React from 'react'

const Video_Section = () => {
  return (
    <>
      <div className="w-full flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-8 xl:gap-12 py-8 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 bg-black">
      {/* Video Container */}
      <div className="w-full lg:w-[55%] xl:w-[50%] max-w-[800px]">
        <video
          autoPlay
          muted
          loop
          controls={false}
          className="w-full h-auto aspect-video rounded-lg shadow-lg"
        >
          <source 
            src="https://edufabrica.net/edufabadmin/videos/edufabrica.mp4" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content Container */}
      <div className="w-full lg:w-[45%] xl:w-[40%] max-w-[600px] p-2 sm:p-4 flex flex-col gap-3 sm:gap-4 md:gap-5">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#F2EFE7]">
          Why Choose Edufabrica
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
          Choose us for top-tier workshops and hands-on training in collaboration with IITs.
          We offer expert-led sessions, career-focused learning, and seamless enrollment with
          secure payments. Our structured programs equip college students with industry-relevant skills,
          ensuring excellence, professional growth, and valuable certifications to enhance future opportunities. 
          Join us today! 
        </p>
      </div>
    </div>
    </>
  )
}

export default Video_Section