import AboutPage from "./aboutPageClient";

export const metadata = {
  title: "About Edufabrica and Team",
  description:"Learn about Edufabrica’s mission, vision, and services.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://edufabrica.net/aboutPageClient/",
  },
};

export default function aboutPage() {
  return <AboutPage/>;
}
