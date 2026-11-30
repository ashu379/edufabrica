import { HiArrowUpRight } from "react-icons/hi2";

// Server-side fetch with ISR
async function getWorkshops() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Technical_workShop/fetch.php",
      { next: { revalidate: 10 } }
    );

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    return data.workshops || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

export const metadata = {
  title: "Industry-Focused Technical Training for Career Growth",
  description:"Gain hands-on skills with live projects, certified training, and industry exposure to become job-ready and excel in today’s technical roles.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/technical-training/",
  },
};

const TechnicalOnline = async () => {
  const tech = await getWorkshops();

  return (
    <>
      <div className="tech h-[30vh] flex justify-center items-end border border-b-black">
        <h1 className="w-full text-center font-semibold text-4xl p-2 text-white">
          Online Technical Training
        </h1>
      </div>

      <div className="h-[60vh] flex justify-center items-center">

      {tech.length > 0 ? (
        <div className="w-[80%]  m-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 max-sm:w-full">
          {tech.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="transition-all duration-300 hover:scale-105">
                <img
                  src={item.image_url}
                  alt={item.title || "Technical workshop"}
                  className="w-full rounded-t-lg"
                />

                <div className="border flex justify-end items-center gap-2 p-3 hover:bg-amber-700 hover:text-white">
                  <p className="font-semibold">{item.cta}</p>
                  <HiArrowUpRight className="w-6 h-6" />
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center p-16 text-center">
          <div>
            <div className="text-6xl mb-4">📘</div>
            <h2 className="text-2xl font-semibold text-gray-600">
              No Technical Workshops Available
            </h2>
            <p className="text-gray-500 mt-2">
              Please check back later for upcoming training programs.
            </p>
          </div>
        </div>
      )}
       </div>
    </>
  );
};

export default TechnicalOnline;
