import React from 'react'
import '@/app/styles/sliders.scss';

const PartenersLogos2 = () => {

     const logos = [

        { name: "Pravega, IIsc Bangalore", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo16.png" },    //  1
        { name: "CultRang, iit goa", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo17.png" },          //  2
        { name: "E-Cell, IIT Guwahati", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo19.png" },       //  3
        { name: "Mechanica, IIT Madras", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo21.png" },      //  4
        { name: "MUN IITI,  IIT Indore", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo22.png" },      //  5
        { name: "Pulse Aiims,  Delhi", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo24.png" },        //  6
        { name: "Comet, IIT Roorkee", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo25.png" },         //  7
        { name: "Saarang, IIT Madras", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo26.png" },        //  8
        { name: "springfest, iit kharagpur", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo27.png" },  //  9
        { name: "Techkriti, IIT Kanpur", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo28.png" },       //  10
        { name: "thomso, iit roorkee", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo29.png" },         // 11
        { name: "Tinkerers, Lab IIT Hyderabad", logo: "https://edufabrica.net/edufabadmin/images/logos/Logo30.png" },// 12
        { name: "Awaaz, iit kharagpur", logo: "https://edufabrica.net/edufabadmin/images/logos/awaaz.png" },         // 13
        { name: "Sangram, iit Roorkee", logo: "https://edufabrica.net/edufabadmin/images/logos/Sangram.png" },      // 14
        { name: "Infinito, iit Patna", logo: "https://edufabrica.net/edufabadmin/images/logos/infinito.webp" },      // 15
        { name: "Wissen, Aiims Bhubaneswar", logo: "https://edufabrica.net/edufabadmin/images/logos/Wissen.jpg" },   // 16
        { name: "Petrichor, IIT Palakkad", logo: "https://edufabrica.net/edufabadmin/images/logos/p.png" }, // 17
        { name: "Celesta, IIT Patna", logo: "https://edufabrica.net/edufabadmin/images/logos/Celesta.png" }, // 18
        { name: "Xpecto, IIT Mandi", logo: "https://edufabrica.net/edufabadmin/images/logos/Xpecto_IIT_Mandi.jpeg" }, // 19
      ];

  return (
   <>
   <div className="partner-slider2">
        <div className="slider-track2">
        {[...logos, ...logos].map((logos, index) => (
            <div className="slide2 flex flex-col items-center" key={index}>
              <img src={logos.logo} alt={logos.name} />
              <p className="partner-name text-center uppercase text-[0.75rem] font-semibold">{logos.name}</p>
            </div>
          ))}
        </div>
      </div>
   </>
  )
}

export default PartenersLogos2