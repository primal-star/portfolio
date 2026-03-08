import HeroSection from "./components/HeroSection";
import ScrollProgress from "./components/home/ScrollProgress";
import ValuePromiseSection from "./components/home/ValuePromiseSection";
import PhilosophySection from "./components/home/PhilosophySection";
import HowIHelpSection from "./components/home/HowIHelpSection";
import FeaturedWorkSection from "./components/home/FeaturedWorkSection";
import HomeCTA from "./components/home/HomeCTA";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <HeroSection />
      <ValuePromiseSection />
      <PhilosophySection />
      <HowIHelpSection />
      <FeaturedWorkSection />
      <HomeCTA />
    </main>
  );
}
