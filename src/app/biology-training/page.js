// Fetch biology workshops (SSG-friendly)
async function getBioWorkshops() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Biology_workShop/fetch.php",
      { next: { revalidate: 10 } },
      
    );

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    return data.events || [];
  } catch (error) {
    console.error("Failed to fetch biology workshops:", error);
    return [];
  }
}

export const metadata = {
  title: "Biology Training by Edufabrica: Discover the Science of Life ",
  description:
    "Discover life sciences with Edufabrica’s Biology Training. Learn genetics, microbiology, and modern lab concepts. Start your journey today!",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/biology-training/",
  },
};

const BioOnline = async () => {
  const bio = await getBioWorkshops();

  return (
    <>
      {/* Top Banner */}
      <div className="bio h-[30vh] flex items-end justify-center">
        <h1 className="w-full text-center text-4xl font-semibold p-4 text-white">
          Biological Online Training
        </h1>
      </div>

      <div className="h-auto  flex justify-center items-center">
        {bio.length > 0 ? (
          <div className="w-[90%] mx-auto grid gap-6 p-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
            {bio.map((item) => (
              <div
                key={item.id} // Ensure item.id is unique
                className="border rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
              >
                {/* Left Side - Image */}
                <div className="w-full">
                  <img
                    src={
                      item.image_url?.startsWith("http")
                        ? item.image_url
                        : `https://edufabrica.net${item.image_url}`
                    }
                    alt={`Workshop: ${item.title}`}
                    className="w-full h-auto object-cover rounded-lg"
                    loading="lazy"
                  />
                </div>

                {/* Right Side - Text + Button */}
                <div className="flex flex-col justify-between items-center w-full text-center">
                  <h2 className="text-xl font-bold my-4 text-gray-900">
                    {item.cta || item.title}{" "}
                    {/* Fallback to title if cta is missing */}
                  </h2>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-amber-700 text-white py-3 rounded hover:bg-white hover:text-amber-700 border border-amber-700 transition-all duration-300"
                    aria-label={`Enroll in ${item.title} workshop`}
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-[90%] mx-auto flex justify-center items-center p-16">
            <div className="text-center">
              <div className="text-6xl mb-4">🧬</div>
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No Biological Workshops Available
              </h2>
              <p className="text-gray-500 max-w-md">
                There are no biological training to display at the moment.
                Please check back later for updates on upcoming programs and
                training sessions!
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default BioOnline;
