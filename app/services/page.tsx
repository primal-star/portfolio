import ServicesHero from "../components/services/ServicesHero";
import ServicesShowcase from "../components/services/ServicesShowcase";
import ProcessTimeline from "../components/services/ProcessTimeline";
import ResultsSection from "../components/services/ResultsSection";
import ServicesFAQ from "../components/services/ServicesFAQ";
import ServicesCTA from "../components/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <main style={{ paddingTop: "88px", background: "#000" }}>
      <ServicesHero />
      <ServicesShowcase />
      <ProcessTimeline />
      <ResultsSection />
      <ServicesFAQ />
      <ServicesCTA />
    </main>
  );
}
