
import AnimationSlider from "./components/AnimationSlider";
import FormSection from "./components/FormSection";
import PartnersLogos1 from "./components/PartnersLogos1";
import PartenersLogos2 from "./components/PartenersLogos2";

import Video_Section from "./components/Video_Section";
import FAQ from "./sections/FAQ";
import AboutSection from "./components/AboutSection";
import Upcoming_Events_Section from "./components/Upcoming_Events_Section";
import StudentsReviews from "./components/StudentsReviews";
import OnlineSection from "./components/OnlineSection";






export default function Home() {
  
  return (
    <>
      <AnimationSlider />
      <FormSection />
      <AboutSection />
      <Upcoming_Events_Section/>
      <OnlineSection/>
      <div className="h-[90vh] flex flex-col justify-center items-center">
        <h2 className="text-center text-[2.4rem] font-semibold mb-8 max-sm:text-[1.8rem]">
          Edufabrica Partners
        </h2>
        <PartnersLogos1 />
        <PartenersLogos2 />
      </div>
      <Video_Section />
      <StudentsReviews/>
      <FAQ />
    
    </>
  );
}


