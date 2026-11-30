import React from "react";

// Fetch events server-side for SSG/ISR
async function getEvents() {
  const res = await fetch("https://edufabrica.net/api/Events/fetch_events.php", {
    next: { revalidate: 10 },
  });
  const data = await res.json();
  if (data.success && data.events) {
    return data.events;
  }
  return [];
}

export const metadata = {
  title: "Join Edufabrica’s Upcoming Workshops & Industry Events",
  description:"Stay updated on Edufabrica’s upcoming events—live workshops, training programs, and industry sessions designed to boost skills and careers.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/upcoming-events/",
  },
};

// SSG page component
const UpcomingEvents = async () => {
  const workshops = await getEvents();

  // Filter events where event_type is "Upcoming"
  const upcomingEvents = workshops.filter(
    (event) =>
      event &&
      event.event_type &&
      event.event_type.toLowerCase() === "upcoming"
  );

  return (
    <>
      <div className="Events_top h-[30vh] flex justify-center items-end">
        <h1 className="w-[100%] text-center font-semibold bg-[#ffffffb3] text-4xl p-2">
          Upcoming Events
        </h1>
      </div>
      <div className="h-auto pb-6">
        {upcomingEvents.length === 0 ? (
          <div className="h-[40vh] flex justify-center items-center">
            <h1 className="text-[2rem] max-sm:text-[1.6rem]">
              No Upcoming events available
            </h1>
          </div>
        ) : (
          <div>
            <div className="w-[90%] m-auto grid py-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {upcomingEvents.map((event, index) => (
                <a
                  key={index}
                  href={event.link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="event-card border p-2 cursor-pointer bg-[#3e4861] block rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#A0C878] hover:text-black"
                >
                  <img
                    src={event.image_url || event.img || "/placeholder-image.jpg"}
                    alt={event.event_head || event.title || "Event image"}
                    className="w-full h-auto object-cover rounded-t-lg"
                  />
                  <div className="py-2">
                    <h2 className="text-white font-semibold text-[1rem]">
                      {event.event_head || event.title || "Untitled Event"}
                    </h2>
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
          </div>
        )}
      </div>
    </>
  );
};

export default UpcomingEvents;