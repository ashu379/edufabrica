"use client";

import React, { useState } from 'react';
import Team from '../components/Team';




const AboutPage = () => {


  const [loading, setLoading] = useState(false);

  const statsData = [
    { number: "100,000+", label: "Students Trained" },
    { number: "50+", label: "Courses Offered" },
    { number: "50+", label: "Certified Trainers" },
    { number: "100+", label: "Colleges Partnered" }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Ethical Edufabrica",
            "description": "Leading training company in India offering industry-recognized certifications and career-focused workshops",
            "url": "https://edufabrica.net",
            "logo": "https://edufabrica.net/logo.png",
            "employee": {
              "@type": "Person",
              "name": "Sachin Thakur"
            }
          })
        }}
      />

      {/* Hero Section */}
      <div className='courses h-[40vh] bg-gradient-to-r from-indigo-600 to-purple-600 flex justify-center items-end relative overflow-hidden'>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <h1 className='w-[100%] text-center font-bold text-5xl p-6 text-white relative z-10'>
          About Ethical Edufabrica
        </h1>
      </div>

      {/* Main Content */}
      <div className='w-[90%] max-w-7xl mx-auto shadow-2xl rounded-2xl overflow-hidden my-8'>
        <div className="px-6 py-12 md:px-16 lg:px-24 bg-gray-50 text-gray-800">
          <div className="max-w-7xl mx-auto">

            {/* Intro Section */}
            <p className="text-xl mb-12 text-center max-w-4xl mx-auto leading-relaxed text-gray-700">
              Edufabrica is a leading training company in India, offering
              industry-recognized certifications and career-focused workshops across 
              Delhi and beyond in collaboration with top colleges. Specializing in
              high-demand technological courses, we provide training programs
              certified by top brands.
            </p>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-12">
              {statsData.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow text-center hover:shadow-md transition-shadow duration-300">
                  <div className="text-3xl font-bold text-indigo-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* What We Offer */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-indigo-600 mb-8 text-center">
                🌟 What We Offer at Edufabrica
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">1. Wide Range of Training Programs</h3>
                    <ul className="list-disc list-inside ml-4 text-gray-700 space-y-2">
                      <li>For All Skill Levels: Beginner to advanced</li>
                      <li>Cutting-Edge Curriculum in latest technologies</li>
                      <li>Hands-on practical learning approach</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">2. Certified Trainings</h3>
                    <ul className="list-disc list-inside ml-4 text-gray-700 space-y-2">
                      <li>Industry-Recognized Certifications</li>
                      <li>Globally Accepted Credentials</li>
                      <li>Partnership with top tech brands</li>
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">3. Workshops & Short-Term Programs</h3>
                    <ul className="list-disc list-inside ml-4 text-gray-700 space-y-2">
                      <li>Winter & Summer Training Sessions</li>
                      <li>Focused, Impactful Skill Sessions</li>
                      <li>Industry expert-led workshops</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">4. Career Guidance Workshops</h3>
                    <ul className="list-disc list-inside ml-4 text-gray-700 space-y-2">
                      <li>Bridging Education and Industry Demands</li>
                      <li>Expert-Led Job Readiness Sessions</li>
                      <li>Resume building and interview preparation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Journey Section */}
            <div className="mb-16 bg-white p-8 rounded-2xl shadow-lg border-l-4 border-indigo-500">
              <h2 className="text-3xl font-bold text-indigo-600 mb-6">
                Our Journey So Far
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Since our inception, Edufabrica has trained over <strong>100,000+ students</strong> across 50+
                courses, supported by 50 certified trainers. Even during COVID-19, we
                adapted to online formats, delivering workshops and internships with
                record-breaking participation. Our commitment to quality education and 
                industry-relevant training has made us a trusted partner for students and colleges alike.
              </p>
            </div>

            {/* Vision Section */}
            <div className="mb-16 bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold text-indigo-600 mb-6">Our Vision</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                We aim to bridge the gap between education and industry by empowering
                students with the skills, certifications, and career guidance needed to
                succeed in today&apos;s dynamic world. Our vision is to create a future where 
                every student is industry-ready and equipped to tackle real-world challenges.
              </p>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gradient-to-r from-indigo-600 to-purple-600 p-10 rounded-2xl shadow-lg text-white">
              <h2 className="text-3xl font-bold mb-6">
                Unlock Your Potential with Edufabrica&apos;s Certification Courses!
              </h2>
              <p className="mb-8 text-indigo-100 text-lg max-w-2xl mx-auto">
                Ready to boost your career? Explore our industry-recognized
                certification courses today and take the first step towards a successful future.
              </p>
              <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
                <div className="text-left bg-white bg-opacity-10 p-4 rounded-lg">
                  <ul className="space-y-2 text-indigo-400">
                    <li className="flex items-center">✅ Industry-Recognized Certifications</li>
                    <li className="flex items-center">✅ Expert Trainers with Real-World Experience</li>
                    <li className="flex items-center">✅ Hands-On, Practical Learning</li>
                    <li className="flex items-center">✅ Flexible On-site & Online Training</li>
                  </ul>
                </div>
                <div className="text-left bg-white bg-opacity-10 p-4 rounded-lg">
                  <ul className="space-y-2 text-indigo-400">
                    <li className="flex items-center">✅ Placement Assistance</li>
                    <li className="flex items-center">✅ Lifetime Access to Resources</li>
                    <li className="flex items-center">✅ 24/7 Learning Support</li>
                    <li className="flex items-center">✅ Affordable Pricing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


     <Team/>

      {/* Final CTA */}
      <div className="bg-indigo-700 py-12 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of successful students who have transformed their careers with Edufabrica
        </p>
        <div className="space-x-4">
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
            View All Courses
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors duration-300">
            Contact Us
          </button>
        </div>
      </div>
    </>
  );
};

export default AboutPage;