import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";

// Import images from public folder
import Logo from "@/app/assests/Logo.jpg";

const columns = [
  {
    heading: "Learn",
    links: [
      { label: "Technical Online", href: "/technical-training" },
      { label: "Biological Online", href: "/biology-training" },
      { label: "Astronomy Online", href: "/astrophysics-training" },
      { label: "All Events", href: "/upcoming-events" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Edufabrica Portfolio", href: "https://drive.google.com/drive/folders/1YMtuACvQNb1DiSAbkolyljrhDFUHd5KL?usp=sharing", external: true },
      { label: "Sitemap", href: "/Sitemap" },
      { label: "About Us", href: "/aboutpage" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/TermsConditions" },
      { label: "Privacy Policy", href: "/Privacy" },
      { label: "Refund & Cancellation", href: "/Refund" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/edufabricadotnet?mibextid=ZbWKwL", Icon: FaFacebook },
  { label: "Instagram", href: "https://www.instagram.com/edufabrica?igsh=bXVlNXNhbmRxdTl2", Icon: FaInstagram },
  { label: "X", href: "https://x.com/edufabrica_", Icon: FaXTwitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/edufabrica/", Icon: FaLinkedin },
  { label: "WhatsApp", href: "https://chat.whatsapp.com/GE8hOSkajVXEwWwXXhOTcQ", Icon: FaWhatsapp },
  { label: "YouTube", href: "https://www.youtube.com/@EdufabricaOfficial", Icon: FaYoutube },
];

const linkClass =
  "inline-block py-0.5 text-white/90 hover:text-white hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 pb-6 pt-14 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-10">
          {/* Logo + contact */}
          <div className="flex flex-col items-start gap-5">
            <Link href="/" aria-label="Edufabrica home" className="rounded-lg bg-white p-2">
              <Image src={Logo} alt="Edufabrica" className="h-auto w-28" />
            </Link>

            <address className="max-w-xs not-italic leading-relaxed text-white/90">
              Manjusha Tower, 303-304, Saini Enclave, Karkardooma, Anand Vihar,
              New Delhi, Delhi, 110092
            </address>
            <p className="text-white/90">Monday to Saturday. Sunday closed.</p>

            <div className="flex flex-col">
              <a className={linkClass} href="tel:+91-9354917003">+918851403432</a>
              <a className={linkClass} href="tel:+91-1147041565">+91-1147041565</a>
              <a className={linkClass} href="mailto:info@edufabrica.net">info@edufabrica.net</a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading}>
              <h3 className="border-b border-white/70 pb-4 text-lg font-semibold">
                {heading}
              </h3>
              <ul className="mt-5 flex flex-col gap-1">
                {links.map(({ label, href, external }) => (
                  <li key={label}>
                    {external ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className={linkClass}>
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span>Follow us:</span>
            <ul className="flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-white/90 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    <Icon size={24} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-white/80">© 2026 Edufabrica. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;