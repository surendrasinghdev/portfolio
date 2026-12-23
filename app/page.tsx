import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Hire from "@/components/Hire";
import LeadJourney from "@/components/LeadJourney";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Proof from "@/components/Proof";
import Roadmap from "@/components/Roadmap";
import Services from "@/components/Services";
import Work from "@/components/Work";
import { faq, links, proof, services, site } from "@/data/content";

// Skip links that are still [placeholders]
const realLinks = [links.linkedin, links.github].filter((l) => !l.includes("["));

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${links.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: realLinks,
  knowsAbout: [
    "Next.js",
    "WordPress",
    "Shopify",
    "SEO",
    "Google Ads",
    "Meta Ads",
    "WhatsApp API",
    "Claude AI",
    ...services.items.map((s) => s.name),
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema)} />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <LeadJourney />
        <Roadmap />
        <Work />
        {proof.show && <Proof />}
        <About />
        <Experience />
        <Hire />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
