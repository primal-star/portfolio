import ContactHero from "../components/contact/ContactHero";
import ContactForm from "../components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main style={{ paddingTop: "88px", background: "#000" }}>
      <ContactHero />
      <ContactForm />
    </main>
  );
}
