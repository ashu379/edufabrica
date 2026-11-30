"use-client";

import React from 'react'
import MSME from "../assests/MSME.png";
import ISO from "../assests/ISO.png";
import ISO27001 from "../assests/ISO27001.png";
import R from "../assests/R.avif";
import CPD from "../assests/CPD.jpeg";
import StartupIndia from "../assests/startup_india.png";
import ISO21 from "../assests/ISO21001.jPEG";
import Image from 'next/image';

const accreditations = [
  {
    title: 'MSME',
    description: 'Ministry of Micro, Small & Medium Enterprises',
    logo: MSME,
    link: 'http://www.mmscertification.com/activeclients.aspx'
  },
  {
    title: 'ISO 9001:2015',
    description: 'International Accreditation Forum',
    logo: ISO,
    link: 'https://www.royalapl.com/Certified_Client.aspx'
  },
  {
    title: 'ISO/IEC 27001',
    description: 'International Accreditation Forum',
    logo: ISO27001,
  },
  {
    title: 'ISO 9001:2015',
    description: 'internationally ISO approved',
    logo: ISO,
  },
  {
    title: 'REGISTERED STATUS',
    description: 'Legally Verified Organization',
    logo: R,
  },
  {
    title: 'CERTIFIED CPD',
    description: 'Continuing Professional Development',
    logo: CPD,
    link: 'https://www.cpdstandards.com/resources/benefits-of-cpd/'
  },
  {
    title: 'Startup India ',
    description: 'Recognized by the Government of India',
    logo: StartupIndia,
    link: "https://tmrsearch.ipindia.gov.in/tmrpublicsearch/"
  },
  {
    title: 'ISO/ICE 21001',
    description: 'Edufabrica institution ISO Certified',
    logo: ISO21,
    link: 'https://www.royalapl.com/Certified_Client.aspx'
  }
];

const Our_Accrediation = () => {
  return (
    <>
     <div className="accrediation h-[30vh] bg-gradient-to-r from-blue-700 to-purple-700 flex justify-center items-end">
        <h1 className="w-full text-center font-semibold bg-white/70 text-4xl p-2">
          Accreditation
        </h1>
      </div>

     <div className="py-10 px-4 sm:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center bg-gray-50">
        {accreditations.map((item, index) => {
          const CardContent = (
            <div
              className="bg-white rounded-xl border border-gray-200 shadow-md p-6 w-full max-w-xs flex flex-col items-center text-center hover:shadow-xl hover:scale-105 transition duration-300"
            >
              <img
                src={item.logo?.src || item.logo}
                alt={`${item.title} logo`}
                className="w-20 h-20 object-contain mb-4"
              />
              <h2 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h2>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          );

          return item.link ? (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              {CardContent}
            </a>
          ) : (
            <div key={index}>{CardContent}</div>
          );
        })}
      </div>
    </>
  )
}

export default Our_Accrediation;