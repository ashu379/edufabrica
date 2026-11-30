import React from "react";
import { HiArrowUpRight } from "react-icons/hi2";


export const metadata = {
  title:"Agriculture Course by Edufabrica: Learn Modern Farming",
  description:"Unlock your future in farming! Join Edufabrica's Agriculture course for hands-on skills in modern farming, sustainability, and innovation. Enroll now!",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/agriculture-training/",
  },
};

// Fetch agriculture workshops (SSG-friendly)
async function getAgriWorkshops() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Agriculture_workShop/fetch.php",
      { next: { revalidate: 10 } } 
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    return data.events||[];
  } catch (error) {
    console.error("Failed to fetch agriculture workshops:", error);
    return [];
  }
}

const Agriculture = async () => {
  const agri = await getAgriWorkshops();

  return (
    <div className="h-auto">
      {/* Top Banner - Always visible */}
      <div className="agriculture h-[30vh] flex justify-center items-end">
        <h1 className="w-full text-center font-semibold text-4xl p-2 text-white">
          Online Agriculture Training
        </h1>
      </div>

      <div className="h-[70vh] flex justify-center items-center">

      

      <div className="h-[60vh] flex justify-center items-center">
        {/* Conditional Rendering with Ternary Operator */}
        {agri.length > 0 ? (
          <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {agri.map((item, index) => (
              <a
                key={item.id || index} // Prefer item.id for uniqueness
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="transform transition-all duration-300 ease-in-out hover:scale-105">
                  {/* Image */}
                  <div>
                    <img
                      src={item.image_url || "/placeholder.jpg"}
                      alt={item.title || "Astrophysics workshop"}
                      className="w-full h-auto object-cover rounded-t-lg"
                    />
                  </div>

                  {/* Button Section */}
                  <div className="w-full border flex items-center justify-end hover:bg-amber-700 hover:text-white transition-all duration-300 ease-in-out">
                    <p className="text-[1.1rem] font-semibold transition-transform duration-300 ease-in-out transform hover:scale-105">
                      {item.cta || item.title || "Learn More"}
                    </p>
                    <HiArrowUpRight className="w-10 h-10 transition-transform duration-300 ease-in-out transform hover:scale-125" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="w-[90%] mx-auto flex justify-center items-center p-16">
            <div className="text-center">
              <div className="text-6xl mb-4">🌾</div>
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No Agriculture Workshops Available
              </h2>
              <p className="text-gray-500 max-w-md">
                There are no agriculture training to display at the moment.
                Please check back later for updates on upcoming programs and
                training sessions!
              </p>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Agriculture;
