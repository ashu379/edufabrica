import React from "react";
import { HiArrowUpRight } from "react-icons/hi2";

export const metadata = {
  title: "Astrophysics Training by Edufabrica: Explore the Universe",
  description:
    "Explore the mysteries of the universe with Edufabrica’s Astrophysics Training. Learn space science, cosmic phenomena, and real-world applications. Enroll now!",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/astrophysics-training/",
  },
};

// Fetch astrophysics workshops (SSG-friendly with ISR)
async function getAstroWorkshops() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Astronomy_workShop/fetch.php",
      {
        next: { revalidate: 10 },
        cache: "force-cache",
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();

    // Safe return
    return Array.isArray(data?.events) ? data.events : [];
  } catch (error) {
    console.error("Failed to fetch astrophysics workshops:", error);
    return [];
  }
}

const Astrophysics = async () => {
  const astro = await getAstroWorkshops();

  return (
    <div className="h-auto">
      {/* Top Banner */}
      <div className="aestronomy h-[30vh] flex justify-center items-end">
        <h1 className="w-full text-center font-semibold text-4xl p-2 text-white">
          Online Astrophysics Training
        </h1>
      </div>

      {/* Content Section */}
      <div className="min-h-[60vh] flex justify-center items-center">
        {astro.length > 0 ? (
          <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {astro.map((item, index) => (
              <a
                key={`${item.id}-${index}`}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open workshop ${item.title}`}
                className="block"
              >
                <div className="transform transition-all duration-300 ease-in-out hover:scale-105 bg-white rounded-lg shadow-md overflow-hidden">
                  
                  {/* Image */}
                  <div className="w-full">
                    <img
                      src={
                        item.image_url?.startsWith("http")
                          ? item.image_url
                          : `https://edufabrica.net${item.image_url}`
                      }
                      alt={`Astrophysics workshop - ${item.title} by Edufabrica`}
                      className="w-full h-auto object-cover rounded-lg"
                      loading="lazy"
                    />
                  </div>

                  {/* CTA Section */}
                  <div className="w-full border-t flex items-center justify-between px-4 py-3 hover:bg-amber-700 hover:text-white transition-all duration-300">
                    <p className="text-[1.05rem] font-semibold truncate">
                      {item.cta || item.title || "Learn More"}
                    </p>
                    <HiArrowUpRight className="w-6 h-6 transition-transform duration-300 hover:scale-125" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="w-[90%] mx-auto flex justify-center items-center p-16">
            <div className="text-center">
              <div className="text-6xl mb-4">🌌</div>
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No Astrophysics Workshops Available
              </h2>
              <p className="text-gray-500 max-w-md">
                There are no astrophysics training to display at the moment.
                Please check back later for updates on upcoming cosmic
                explorations, space science programs, and training sessions!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Astrophysics;