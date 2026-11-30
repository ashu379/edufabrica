import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Oswald } from 'next/font/google'
import arrow from '../assests/arrow.png'
import bioImg from '../assests/Bio_online.webp'
import astroImg from '../assests/Astro_online.webp'
import techImg from '../assests/tech-online.webp' 

const oswald = Oswald({ subsets: ['latin'], weight: ['600', '700'] })

const courses = [
  { title: 'Biological', img: bioImg, href: '/biology-training', frame: 'border-l border-t' },
  { title: 'Astrophysics', img: astroImg, href: '/astrophysics-training', frame: 'border-x border-t' },
  { title: 'Technical', img: techImg, href: '/technical-training', frame: 'border-r border-t' },
]

const OnlineSection = () => {
  return (
    <section className="bg-white py-10 min-h-[80vh]">
      <div className="mx-auto w-[80%]">
        <h1 className="mb-8 text-center text-[2.5rem] font-bold text-black">Online Courses</h1>

        <div className="flex flex-col items-stretch justify-evenly gap-10 md:flex-row md:gap-6">
          {courses.map(({ title, img, href, frame }) => (
            <Link
              key={title}
              href={href}
              className="group relative block h-56 w-full md:w-1/3"
            >
              {/* thin white frame line */}
              <div className={`absolute inset-0 border-white/80 ${frame}`} />

              {/* image + dark overlay */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={img}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 20vw, 70vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>

              {/* centered title */}
              <h2
                className={`${oswald.className} absolute inset-0 flex items-center justify-center text-4xl font-bold text-white`}
              >
                {title}
              </h2>

              {/* orange arrow badge, overlapping the top-right corner */}
              <span className="absolute -right-4 -top-6 flex h-18 w-18 items-center justify-center rounded-full bg-orange-500 transition-transform duration-200 group-hover:scale-105 max-md:h-20 max-md:w-20">
                <Image src={arrow} alt="" width={64} className="h-auto w-14 max-md:w-10 rotate-[-30deg]" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OnlineSection