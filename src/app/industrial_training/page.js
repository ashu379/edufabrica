import React from "react";


export const metadata = {
  title: "Industrial Training for Pharma Students & Career Growth",
  description:"Get certified training, live projects, and industry exposure with Edufabrica to bridge the gap between academics and pharma careers.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/industrial_training/",
  },
};

const Industrial_Training = () => {
  return (
    <>
      <div className="courses h-[30vh] flex justify-center items-end bg-cover bg-center bg-no-repeat">
        <h1 className="w-full text-center font-semibold text-4xl p-2 text-white max-sm:text-2xl bg-black/60">
          Industrial Training
        </h1>
      </div>

      {/* Content Section */}
      <div className="w-[90%] max-sm:w-[95%] mx-auto py-8 px-4">
        {/* Image and Intro Text */}
        <div className="flex gap-6 max-lg:flex-col">
          <img
            src="https://edufabrica.net/edufabadmin/images/online-course.webp"
            className="w-[45%] max-lg:w-full rounded-lg object-cover"
            alt="Industrial Training"
          />
          <div className="flex flex-col gap-4">
            <h2 className="text-[2.4rem] font-semibold text-gray-800 leading-snug">
              𝑩𝒓𝒊𝒅𝒈𝒊𝒏𝒈 𝒕𝒉𝒆 𝑮𝒂𝒑 𝑩𝒆𝒕𝒘𝒆𝒆𝒏 𝑨𝒄𝒂𝒅𝒆𝒎𝒊𝒂 𝒂𝒏𝒅 𝑰𝒏𝒅𝒖𝒔𝒕𝒓𝒚
            </h2>
            <p className="text-[2rem] italic text-blue-600">
              “𝐅𝐫𝐨𝐦 𝐂𝐥𝐚𝐬𝐬𝐫𝐨𝐨𝐦𝐬 𝐭𝐨 𝐂𝐚𝐫𝐞𝐞𝐫𝐬 – 𝐄𝐝𝐮𝐟𝐚𝐛𝐫𝐢𝐜𝐚 𝐋𝐞𝐚𝐝𝐬 𝐭𝐡𝐞 𝐖𝐚𝐲!”
            </p>
            <p className="text-[1.3rem] text-gray-700 leading-relaxed">
              In today’s ever-evolving scientific and pharmaceutical landscape,
              the gap between academic knowledge and industry expectations has
              long been a challenge for aspiring professionals. Edufabrica is
              actively redefining this narrative through its immersive
              Industrial Training Programs – crafted to equip students with
              practical skills, confidence, and real-world exposure to thrive.
            </p>
          </div>
        </div>

        {/* Why It Matters */}
        <div className="mt-10 space-y-6">
          <div>
            <h2 className="text-3xl font-semibold text-gray-800">
              𝐖𝐡𝐲 𝐈𝐭 𝐌𝐚𝐭𝐭𝐞𝐫𝐬:
            </h2>
            <p className="text-base text-gray-700 mt-2">
              While universities provide foundational knowledge, the dynamic
              pharma, biotech, and life sciences industries demand more –
              hands-on experience, regulatory awareness, critical thinking, and
              adaptability. Edufabrica serves as a powerful bridge between
              theoretical learning and industry-grade application.
            </p>
          </div>

          {/* About the Program */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-800">
              𝐀𝐛𝐨𝐮𝐭 𝐭𝐡𝐞 𝐏𝐫𝐨𝐠𝐫𝐚𝐦:
            </h2>
            <p className="text-base text-gray-700 mt-2">
              Edufabrica’s Industrial Training is more than just a course—it’s a
              career accelerator. Tailored for students in Pharmaceutical
              Sciences and Technology to align with industrial demands.
            </p>
          </div>

          {/* Features */}
          <ul className="list-none list-inside text-gray-700 pl-2">
            <li>✅ Certified Industry Training</li>
            <li>✅ Live Project-Based Learning</li>
            <li>✅ Experience Letter</li>
            <li>✅ Instrument Handling and SOPs</li>
            <li>✅ Accommodation, Canteen and Bus facilities included</li>
          </ul>
        </div>

        {/* Enroll Banner */}
        <div className="mt-12 bg-blue-50 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center text-blue-900">
            📢 Enroll Today and Invest in Your Future!
          </h2>
          <p className="text-center text-gray-700 text-base mb-6">
            The world needs thinkers, doers, and innovators. With{" "}
            <span className="font-semibold text-blue-600">
              Edufabrica’s Industrial Training
            </span>
            , you’re not just learning—you’re becoming industry-ready.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-gray-800 text-sm sm:text-base">
            <div className="space-y-2">
              <p>
                📅 <strong>Limited Seats</strong>
              </p>
              <p>
                📍 <strong>Mode:</strong> Online
              </p>
              <p>
                📍 <strong>Venue:</strong> Daman (Offline Mode Available)
              </p>
            </div>
            <div className="space-y-2">
              <p>🌐 Also Available Online for Pan-India Students</p>
              <p>
                📞 <strong>Contact:</strong>
              </p>
              <ul className="list-disc list-inside ml-4">
                <li>+91-9354823927</li>
                <li>+91-8799743879</li>
              </ul>
              <p>
                📧 <strong>Email:</strong> info@edufabrica.net
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Industrial_Training;
