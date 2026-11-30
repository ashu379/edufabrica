"use client"

import React from 'react'

const sitemapData = [
    { loc: "https://edufabrica.net/", label: "Home", priority: 0.8 },
    { loc: "https://edufabrica.net/Upcoming_Events", label: "Upcoming Events", priority: 0.6 },
    { loc: "https://edufabrica.net/Past_Events", label: "Past Events", priority: 0.6 },
    { loc: "https://edufabrica.net/Technical", label: "Technical Courses", priority: 0.6 },
    { loc: "https://edufabrica.net/Biological", label: "Biological Courses", priority: 0.6 },
    { loc: "https://edufabrica.net/Aerospace", label: "Aerospace Courses", priority: 0.6 },
    { loc: "https://edufabrica.net/Agriculture", label: "Agriculture Courses", priority: 0.5 },
    { loc: "https://edufabrica.net/Industrial_Training", label: "Industrial Training", priority: 0.5 },
    { loc: "https://academy.edufabrica.net/", label: "Academy Portal", priority: 0.5 },
    { loc: "https://edufabrica.net/AboutPage/", label: "About Us", priority: 0.5 },
    { loc: "https://edufabrica.net/Gallery", label: "Gallery", priority: 0.5 },
    { loc: "https://edufabrica.net/Blog", label: "Blog", priority: 0.5 },
    { loc: "https://edufabrica.net/StudentsCertificate", label: "Student Certificate", priority: 0.5 },
    { loc: "https://edufabrica.net/Refund_Cancellation", label: "Refund & Cancellation", priority: 0.5 },
    { loc: "https://edufabrica.net/Privacy", label: "Privacy Policy", priority: 0.5 },
    { loc: "https://edufabrica.net/Our_Accrediation", label: "Our Accrediation", priority: 0.5 },
    { loc: "https://edufabrica.net/TermsConditions", label: "Terms & Conditions", priority: 0.5 },
];

const Sitemap = () => {
  return (
   <>

 <div className='h-[30vh] bg-[#143D60]  flex justify-center items-end border'>
                <h1 className='w-[100%] text-center bo font-semibold  text-4xl p-2 text-white'>Edufabrica Sitemap</h1>
            </div>
            <div className="min-h-screen bg-gray-50 py-10 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sitemapData.map((item, index) => (
                            <a
                                key={index}
                                href={item.loc}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block border border-gray-200 rounded-2xl shadow-sm p-5 bg-white hover:shadow-md transition"
                            >
                                <h2 className="text-lg font-semibold text-blue-600">{item.label}</h2>
                                <p className="text-sm text-gray-600 break-words">{item.loc}</p>
                                <p className="text-xs text-gray-400 mt-2">Priority: {item.priority}</p>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

   </>
  )
}

export default Sitemap