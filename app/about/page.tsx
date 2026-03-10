import AboutHero from "../components/about/AboutHero";
import VisionSection from "../components/about/VisionSection";
import ValuesSection from "../components/about/ValuesSection";
import WorkTimeline from "../components/about/WorkTimeline";
// import TestimonialCarousel from "../components/about/TestimonialCarousel";
import AboutCTA from "../components/about/AboutCTA";

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "88px", background: "#000" }}>
      <AboutHero />
      <VisionSection />
      <ValuesSection />
      <WorkTimeline />
      {/* <TestimonialCarousel /> */}
      <AboutCTA />
    </main>
  );
}
