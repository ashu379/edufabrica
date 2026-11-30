import React, { useState } from "react";

const teamData = [
  {
    name: "Sachin Thakur",
    role: "Tehnical Head",
    description:
      " Sachin Thakur, the backbone of Edufabrica seamless execution, Technical Head with expertise in team management, leading tech teams, and overseeing end-to-end software development. Skilled in aligning technology with business goals, driving operational efficiency, and closing strategic deals. Also experienced as a salesperson, bridging the gap between technical solutions and client needs. Focused on execution, innovation, cross-functional collaboration, and sustainable team growth. ",
    image: "https://edufabrica.net/edufabadmin/team/sachin.webp",
    LinkedIn: "https://www.linkedin.com/in/sachin-thakur-55718a2b2/",
    accentColor: "#4F8EF7",
  },
  {
    name: "Gaurav Sharma",
    role: "Team Leader",
    description:
      " Gaurav Sharma Senior Sales Professionalis a dedicated Sales Leader and Team Leader with strong expertise in team management, business development, and client relationship management. He leads and mentors sales teams, drives performance, and develops strategic initiatives that contribute to business growth and organizational success. Known for his effective problem-solving skills, he efficiently handles client and operational challenges while ensuring smooth collaboration across teams. In addition, he oversees all online session groups, ensuring seamless coordination, communication, and successful execution of virtual programs and activities. ",
    image: "https://edufabrica.net/edufabadmin/team/Gaurav.webp",
    LinkedIn: "https://www.linkedin.com/in/gaurav-sharma-68a4a32b4/",
    accentColor: "#F97316",
  },
  {
    name: "Chhavi Arora",
    role: "Sales Manager",
    description:
      " Chhavi Arora is a Senior Sales Manager responsible for managing team operations, coordinating daily workflow, and maintaining effective client communication. She plays a key role in ensuring smooth organizational processes, supporting team productivity, and contributing to overall business growth through strong management and communication skills. ",
    image: "https://edufabrica.net/edufabadmin/team/chavvi.webp",
    LinkedIn: "https://www.linkedin.com/in/chhavi-arora-3779263a7/",
    accentColor: "#A855F7",
  },
  {
    name: "Yug Arya",
    role: "Operational Head",
    description:
      " Yug Arya oversees Sales Operations, ensuring seamless coordination between clients, sales teams, and business processes. He manages client communication, streamlines operational workflows, and supports business growth through effective sales execution and relationship management. In addition, he leads the planning and on-ground management of workshops and events, ensuring smooth operations and a professional experience for all participants. His focus on efficiency, coordination, and customer satisfaction helps drive consistent business success. ",
    image: "https://edufabrica.net/edufabadmin/team/yug.webp",
    LinkedIn: "https://www.linkedin.com/in/yug-arya-2743b3413/",
    accentColor: "#10B981",
  },
  {
    name: "Ashu Lohra",
    role: "Full Stack Developer",
    description:
      "Ashu Lohra is a Full Stack Developer at Edufabrica, specializing in both frontend and backend development. He designs and develops creative, user-friendly websites, builds high-converting event landing pages, manages multiple web platforms, and oversees the company’s technical operations with efficiency and innovation. With strong expertise in modern web technologies, Ashu focuses on creating responsive, performance-driven, and visually engaging digital experiences. He also handles website maintenance, technical support, API integrations, and optimization to ensure smooth functionality across all platforms. ",
    image: "https://edufabrica.net/edufabadmin/team/ashu.png",
    LinkedIn: "https://www.linkedin.com/in/ashu-lohra-73579926a/",
    accentColor: "#06B6D4",
  },

];

const LinkedInIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const MemberCard = ({ member, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative  flex flex-col h-full overflow-hidden rounded-[20px] border bg-[#111118] transition-all duration-300 w-full"
      style={{
        borderColor: hovered ? `${member.accentColor}60` : "#ffffff12",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 60px ${member.accentColor}20`
          : "0 4px 24px #00000040",
      }}
    >
      {/* Accent Bar */}
      <div
        className="h-[3px] transition-all duration-500"
        style={{
          background: member.accentColor,
          width: hovered ? "100%" : "40px",
        }}
      />

      {/* Number */}
      <div className="absolute top-5 right-5 text-[11px] tracking-[0.1em] text-white/20 font-mono">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Image */}
      <div className="px-5 sm:px-7 pt-5 sm:pt-7">
        <div
          className="overflow-hidden rounded-[14px] border-2 w-[90px] h-[90px] sm:w-[120px] sm:h-[120px]"
          style={{
            borderColor: `${member.accentColor}40`,
          }}
        >
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-3 px-5 sm:px-7 pt-4 pb-5 sm:pb-7">
        {/* Role */}
        <span
          className="inline-block w-fit rounded-md border px-3 py-1 text-[12px] sm:text-[15px] uppercase tracking-[0.15em] font-mono"
          style={{
            color: member.accentColor,
            background: `${member.accentColor}18`,
            borderColor: `${member.accentColor}30`,
          }}
        >
          {member.role}
        </span>

        {/* Name */}
        <h3 className="text-[1.2rem] sm:text-[1.4rem] font-bold text-[#F0EFEA] leading-tight break-words">
          {member.name}
        </h3>

        {/* Description */}
        <p className="text-[0.92rem] sm:text-[1rem] leading-7 text-white/60 flex-1">
          {member.description}
        </p>

        {/* LinkedIn */}
        {member.LinkedIn && (
          <a
            href={member.LinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.05em] font-mono transition-opacity duration-300"
            style={{
              color: member.accentColor,
              opacity: hovered ? 1 : 0.7,
            }}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        )}
      </div>
    </div>
  );
};

const Team = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0F] font-sans">
      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div className="max-w-[1200px] mx-auto border-b border-white/10 px-4 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-white/30 font-mono">
              Edufabrica — {new Date().getFullYear()}
            </p>

            <h1 className="text-[42px] sm:text-[72px] font-black leading-none tracking-[-0.03em] text-[#F0EFEA]">
              Core Team
            </h1>
          </div>

          <p className="max-w-[320px] text-sm leading-7 text-white/40">
            The passionate professionals driving Edufabrica's mission to
            transform education.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="flex flex-wrap   justify-center gap-5 px-4 sm:px-8 py-10 sm:py-16 max-w-[1400px] mx-auto">
        {teamData.map((member, index) => (
          <div key={index} className="w-full   sm:w-[48%] xl:w-[48%] min-w-0">
            <MemberCard member={member} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
