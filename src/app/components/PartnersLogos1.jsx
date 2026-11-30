import React from 'react'
import '@/app/styles/sliders.scss';

const PartnersLogos1 = () => {

     const logos = [
        { name: "advitya, iit bombay", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo1.png" },           // 1
        { name: "pravaah, iit bhubaneswar", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo2.png" },      // 2
        { name: "aavhan, iit bombay", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo3.png" },            // 3
        { name: "alma fiesta, iit bhubaneswar", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo4.png" },  // 4
        { name: "Antaragni, IIT Kanpur", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo5.png" },         // 5
        { name: "aura, aiims jodhpur", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo6.png" },           // 6
        { name: "BITSMUN, Hyderabad", logo: "https://edufabrica.net/edufabadmin/images/logos/bitsmun.png" },          // 7
        { name: "E-Cell, IIT Patna ", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo8.png" },            // 8
        { name: "Elan & nVision, IIT Hyderabad", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo9.png" }, // 9 
        { name: "FCC, IIT HYDERABAD", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo10.png" },           // 10
        { name: "IIC, IIT HYDERABAD", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo11.png" },           // 11
        { name: "E-cell, IIT Bombay", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo12.png" },           // 12
        { name: "iit (bhu) varanasi", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo13.png" },           // 13
        { name: "Civil Conclave, IIT Roorkee", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo14.png" },  // 14
        { name: "tirutsava, iit tirupati", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo15.png" },      // 15
        { name: "Alcheringa, iit Guwahati", logo: "https://edufabrica.net/edufabadmin/images/logos/alcheringa.jpg" }, // 16
        { name: "Advitiya, iit Ropar", logo: "https://edufabrica.net/edufabadmin/images/logos/Advitiiya" },           // 17
        { name: "Spirit, iit Guwahati", logo: "https://edufabrica.net/edufabadmin/images/logos/spirit.png" },         // 18
        { name: "eDC, iit Delhi", logo: "https://edufabrica.net/edufabadmin/images/logos/eDC.png" },  
        { name: "Udghosh, IIT Kanpur", logo: "https://edufabrica.net/edufabadmin/images/logos/Udghosh.webp" },                // 19
    ];

  return (
    <>
      <div className="partner-slider">
        <div className="slider-track">
          {[...logos, ...logos].map((logos, index) => (
            <div className="slide flex flex-col items-center" key={index}>
              <img src={logos.logo} alt={logos.name} />
              <p className="partner-name text-center uppercase text-[0.75rem] font-semibold">
                {logos.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default PartnersLogos1