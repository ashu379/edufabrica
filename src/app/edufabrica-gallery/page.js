import Gallery from "./galleryClient";

export const metadata = {
  title: "Edufabrica-Training Gallery: Images & Videos",
  description:"Explore Edufabrica’s public training gallery featuring real images and videos from workshops, labs, and sessions—open for everyone to view.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/edufabrica-gallery/",
  },
};

export default function aboutPage() {
  return <Gallery/>;
}
