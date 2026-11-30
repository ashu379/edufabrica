import Image from "next/image";
import Link from "next/link";

// Revalidate every 10 seconds (ISR)
export const revalidate = 10;

async function getEvents() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Events/fetch_events.php",
      {
        next: { revalidate: 10 }, // ✅ matches the route-level revalidate
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch events");
    }

    const data = await res.json();
    return data?.success && data?.events ? data.events : [];
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}

const Upcoming_Events_Section = async () => {
  
  const workshops = await getEvents();

  const upcomingEvents = workshops.filter(
    (event) =>
      event?.event_type?.toLowerCase() === "upcoming"
  );

  return (
    <section className="h-auto py-[2em] bg-black">
      <h2 className="text-white text-center font-semibold text-4xl mb-6">
        Upcoming Workshops
      </h2>

      {upcomingEvents.length === 0 ? (
        <div className="h-[40vh] flex justify-center items-center">
          <h3 className="text-white text-[1.6rem]">
            No Upcoming events available
          </h3>
        </div>
      ) : (
        <div className="w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
          {upcomingEvents.slice(0, 4).map((event, index) => (
            <a
              key={index}
              href={event.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border p-2 bg-[#3e4861] rounded-lg shadow-md 
                         transition-transform duration-300 hover:scale-105 
                         hover:bg-[#A0C878] hover:text-black"
            >
                             <div className="relative w-full h-[50vh]">
                                <Image
                                  src={event.image_url || event.image_url}
                                  alt={event.event_head || "Event image"}
                                  fill
                                  className="object-cover rounded-t-lg"
                                  priority={false}
                                />
                              </div>

              <div className="py-2">
                <h3 className="font-semibold text-lg text-white">
                  {event.event_head || event.title || "Untitled Event"}
                </h3>

                {event.date && (
                  <p className="text-gray-300 text-sm">{event.date}</p>
                )}

                {event.location && (
                  <p className="text-gray-300 text-sm">{event.location}</p>
                )}
              </div>
            </a>
          ))}
        </div>
       
      )}
      <div className="my-[2em]">
        
                   <Link
            href="/upcoming-events"
            className="hover:bg-gray-100 px-2 py-1 rounded text-center py-[0.45em] px-[1em] rounded-2xl border border-amber-50 text-[#FF761C] text-[1.2rem] cursor-pointer"
          >
            View More
          </Link>
         
      </div>
    </section>
  );
};

export default Upcoming_Events_Section;
