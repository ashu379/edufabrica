import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import Logo from "@/app/assests/Logo.jpg";
import Image from "next/image";
import Link from "next/link";
import Message from "./components/Message";
import Analytics from "./components/Analytics";
import CertificateEnquery from "./components/CertificateEnquery";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Edufabrica | Professional Online Courses & Certifications",
  description: "Ethical Edufabrica helps you master in-demand skills with expert-led courses, certifications, and live training that get real results.",
   keywords: [
    "Edufabrica",
    "online learning",
    "skill development",
    "certification courses",
    "training programs",
    "e-learning platform",
    "IT training",
    "career growth",
  ],
   robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net",
  },
  openGraph: {
    title: "Edufabrica – Online Learning & Skill Development Platform",
    description:
      "Join Edufabrica to access expert-led online courses, certification programs, and career-enhancing skill development opportunities.",
    url: "https://edufabrica.net",
    siteName: "Edufabrica",
    images: [
      {
        url: "https://edufabrica.net/_next/static/media/Logo.6324fde1.jpg",
        width: 1200,
        height: 630,
        alt: "Edufabrica Learning Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
};




export default function RootLayout({ children }) {
  return (
    <html lang="en">
    
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Analytics/>
        <div className="diwali_head flex justify-between px-[4em] py-[1em] items-center max-sm:py-[0.65em]">
        <div className="w-[20%]">
          <Link
          href="/"
          >
          <Image
            className="w-[20%] max-sm:w-[90%] h-auto"
            src={Logo}
            alt="edufabrica"
          />
          </Link>
        </div>

        <div className="w-[60%] max-sm:hidden">
          <h1 className="top-head text-[2.8rem] text-center text-white">
            Ethical Edufabrica
          </h1>
        </div>


        <div className="w-[20%] max-sm:hidden"></div>
      </div>
        <Header/>
        <ScrollTop/>  
        {children}
        <Message/>
        <Footer/>
        <CertificateEnquery/>
      </body>
    </html>
  );
}
