"use client";

import { useEffect, useRef, useState } from "react";

const people = [
  {
    photo: "https://edufabrica.net/edufabadmin/students/Khushi_Rastogi.webp",
    name: "Khushi Rastogi",
    profession: "BTech CSE",
    description:"I attended a two-day offline AIML workshop at Sangram’25, IIT Roorkee, conducted by Ethical Edufabrica Pvt. Ltd®, where I also got the opportunity to contribute as a Campus Ambassador. Grateful to receive both the Campus Ambassador Certificate and Participation Certificate. It was one of my first exposures to AI & Machine Learning, and it really helped me understand the basics while connecting with amazing people. ",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/Yadnesh.webp",
    name: "Yadnesh S Tankar",
    profession: "Biologics and Biosimilars",
    description:"I am pleased to share that I recently completed a workshop on CRISPR Genomics & Personalized Medicine, organized by Ethical Edufabrica Pvt. Ltd. in association with AUXESIS and Grant Government Medical College (JJ Hospital). The workshop provided valuable computational insights into gene editing, therapeutic applications, and bioinformatics-driven workflows, highlighting the growing role of genomics in personalized medicine. ",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/sagar_kumar.webp",
    name: "Sagar Kumar",
    profession: "B.Sc. Biotechnology",
    description:"Grateful to have participated in a 2-day offline workshop on “Bioinformatics in Cancer Research” organized by Ethical Edufabrica Pvt. Ltd® in collaboration with the EDC, IIT Delhi. The workshop provided valuable hands-on exposure to important bioinformatics tools used in cancer research and drug discovery. I learned how researchers analyze genomic and molecular data using platforms such as GDC Data Portal, SwissTargetPrediction, PyRx, and MTiOpenScreen, along with other computational tools used for target identification and virtual screening.",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/Yadnesh.webp",
    name: "Yadnesh S Tankar",
    profession: "Biologics and Biosimilars",
    description:" I am pleased to share that I recently completed a workshop on CRISPR Genomics & Personalized Medicine, organized by Ethical Edufabrica Pvt. Ltd. in association with AUXESIS and Grant Government Medical College (JJ Hospital). The workshop provided valuable computational insights into gene editing, therapeutic applications, and bioinformatics-driven workflows, highlighting the growing role of genomics in personalized medicine. ",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/Nivant.webp",
    name: "Nivant Jain",
    profession: "Aeronautical Engineering",
    description:"I have successfully completed a one-month Online Training and Internship Program in Astrophysics with Ethical Edufabrica Pvt. Ltd., conducted in association with Civil Conclave, IIT Roorkee. During the internship, I worked on a technical project titled “Detection of Exoplanets Using the Transit Method.” The project involved analyzing stellar light curves to identify periodic flux variations caused by planetary transits, understanding signal-to-noise limitations, and interpreting observational data to estimate planetary parameters.",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/Kuna.png",
    name: "Kuna Dilli Priya",
    profession: "CSE (AI&ML)",
    description:"Thrilled to share that we, have completed the Generative AI, Machine Learning & Data Science Workshop at IIT Tirupati held on 8 th and 9th November 2025 conducted by Ethical Edufabrica Pvt. Ltd® in collaboration with Techmaniacs - Robotics and Electronics Club, IIT Tirupati .",
  },
  {
    photo: "https://edufabrica.net/edufabadmin/students/Thanu.webp",
    name: "Thanu George",
    profession: "B.E. CSE student at BMSCE",
    description:" Grateful to have attended the 2-Day Offline Workshop on IoRT conducted as part of Pravega, IISc Bangalore – Workshop Series XVII, in collaboration with Ethical Edufabrica Pvt. Ltd®. The workshop was beginner-friendly yet comprehensive. It covered key concepts across semiconductors, cloud computing, IoT, IoRT, Edge AI, Agentic AI, ML and computer vision.",
  },
];

export default function StudentsReviews() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const reviewWrapRef = useRef(null);
  const gsapRef = useRef(null);

  // Dynamically load GSAP
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.9.1/gsap.min.js";
    script.onload = () => {
      gsapRef.current = window.gsap;
    };
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const slide = (direction, nextIndex) => {
    if (isAnimating || !gsapRef.current) return;
    const gsap = gsapRef.current;
    const el = reviewWrapRef.current;
    if (!el) return;

    setIsAnimating(true);
    const width = el.offsetWidth;
    const outX = direction === "left" ? -width : width;
    const inX = direction === "left" ? width : -width;

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
    });

    tl.to(el, { duration: 0.35, opacity: 0, x: outX, ease: "power2.in" })
      .call(() => setCurrent(nextIndex))
      .set(el, { x: inX })
      .to(el, { duration: 0.35, opacity: 1, x: 0, ease: "power2.out" });
  };

  // Auto play
useEffect(() => {
  const interval = setInterval(() => {
    if (!isAnimating) {
      const next = current === people.length - 1 ? 0 : current + 1;
      slide("left", next);
    }
  }, 4000);

  return () => clearInterval(interval);
}, [current, isAnimating]);

  const goLeft = () => {
    const next = current === 0 ? people.length - 1 : current - 1;
    slide("right", next);
  };

  const goRight = () => {
    const next = current === people.length - 1 ? 0 : current + 1;
    slide("left", next);
  };

  const person = people[current];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center font-['Shippori_Antique',sans-serif] px-4 py-12">
      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Shippori+Antique&display=swap');`}</style>

      <div className="w-full max-w-3xl flex flex-col items-center">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-3 text-gray-900 tracking-tight">
          Our Students Reviews
        </h1>
        <div className="h-1 w-20 bg-[#143D60] rounded-full mb-12" />

        {/* Card with Arrows */}
        <div className="relative w-full flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={goLeft}
            disabled={isAnimating}
            aria-label="Previous review"
            className="absolute left-0 z-10 -translate-x-1 sm:translate-x-0 group"
          >
            <span className="block w-4 h-4 sm:w-5 sm:h-5 border-[#143D60] border-b-[3px] border-l-[3px] rotate-45 transition-transform duration-200 group-hover:scale-125" />
          </button>

          {/* Card */}
          <div className="w-full mx-8 sm:mx-12 rounded-3xl shadow-[0_2px_24px_rgba(99,99,99,0.15)] overflow-hidden">
            <div
              ref={reviewWrapRef}
              className="flex flex-col items-center px-6 sm:px-12 pt-10 pb-8 w-full"
            >
              {/* Avatar */}
              <div className="relative mb-5">
                <div
                  className="rounded-full bg-cover bg-center shadow-[5px_-3px_0px_rgb(79,143,326)]"
                  style={{
                    backgroundImage: `url(${person.photo})`,
                    width: "clamp(80px, 10vw + 40px, 130px)",
                    height: "clamp(80px, 10vw + 40px, 130px)",
                  }}
                />
                {/* Quote badge */}
                <div className="absolute -top-1 -left-3 w-8 h-8 rounded-full bg-[#143D60] flex items-center justify-center text-white text-lg font-serif leading-none select-none">
                  "
                </div>
              </div>

              {/* Name */}
              <p className="text-base sm:text-lg font-bold tracking-widest text-gray-900 mb-1">
                {person.name}
              </p>

              {/* Profession */}
              <p className="text-sm sm:text-base text-[#143D60] tracking-wider mb-5">
                {person.profession}
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-500 text-center leading-8 max-w-xl mb-4">
                {person.description}
              </p>

              {/* Dot indicators */}
              <div className="flex gap-2 mt-2 mb-2">
                {people.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (i === current || isAnimating) return;
                      slide(i > current ? "left" : "right", i);
                    }}
                    aria-label={`Go to review ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current ? "bg-[#143D60] w-5" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={goRight}
            disabled={isAnimating}
            aria-label="Next review"
            className="absolute right-0 z-10 translate-x-1 sm:translate-x-0 group"
          >
            <span className="block w-4 h-4 sm:w-5 sm:h-5 border-blue-400 border-b-[3px] border-r-[3px] -rotate-45 transition-transform duration-200 group-hover:scale-125" />
          </button>
        </div>
      </div>
    </div>
  );
}