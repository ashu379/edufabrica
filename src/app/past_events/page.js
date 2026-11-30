import React from "react";

export const metadata = {
  title: "Highlights from Edufabrica’s Past Events & Workshops",
  description:
    "Explore Edufabrica’s past events—workshops, training sessions, and industry programs that empowered students with real-world skills and experience.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/past_events/",
  },
};

// Fetch all events (SSG-friendly)
async function getEvents() {
  try {
    const res = await fetch(
      "https://edufabrica.net/api/Events/fetch_events.php",
      { next: { revalidate: 3600 } } // ISR: refresh every hour
    );

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    return data.events || [];
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return [];
  }
}

const PastEvents = async () => {
  const workshops = await getEvents();

  // Keep only "Past" events
  const filtered = workshops.filter(
    (event) => event?.event_type?.toLowerCase() === "past"
  );

  // Order by id (highest id = newest added = top).
  // If there is no id, reverse the API order instead.
  const hasIds = filtered.every((event) => !Number.isNaN(Number(event?.id)));

  const pastEvents = hasIds
    ? [...filtered].sort((a, b) => Number(b.id) - Number(a.id))
    : [...filtered].reverse();

  return (
    <>
      {/* Top Banner */}
      <div className="Events_top h-[30vh] flex justify-center items-end">
        <h1 className="w-full text-center font-semibold bg-[#ffffffb3] text-4xl p-2">
          Past Events
        </h1>
      </div>

      {/* Events Grid */}
      <div className="h-auto pb-6">
        {pastEvents.length === 0 ? (
          // Show message when no past events
          <div className="w-[90%] m-auto flex justify-center items-center p-16">
            <div className="text-center">
              <div className="text-6xl mb-4">📅</div>
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                No Past Events Available
              </h2>
              <p className="text-gray-500 max-w-md">
                There are no past events to display at the moment. Check back
                later for updates on our upcoming events!
              </p>
            </div>
          </div>
        ) : (
          // Show grid of events
          <div className="w-[90%] m-auto grid py-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {pastEvents.map((event, index) => (
              <a
                key={event.id || index}
                href={event.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="event-card border p-2 cursor-pointer bg-[#3e4861] block rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#A0C878] hover:text-black"
              >
                <img
                  src={event.image_url || event.img}
                  alt={event.event_head || event.title || "Event image"}
                  className="w-full h-auto object-cover rounded-t-lg"
                />
                <div className="py-2">
                  <h2 className="text-white font-semibold text-lg">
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
        )}
      </div>
    </>
  );
};

export default PastEvents;