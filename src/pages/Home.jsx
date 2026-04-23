import Hero from "../components/home/Hero.jsx";
import SmartSearch from "../components/home/SmartSearch.jsx";
import WhoWeAre from "../components/home/WhoWeAre.jsx";
import WhatWeDo from "../components/home/WhatWeDo.jsx";
import Industries from "../components/home/Industries.jsx";
import Brands from "../components/home/Brands.jsx";
import DynamicCards from "../components/home/DynamicCards.jsx";
import FAQ from "../components/home/FAQ.jsx";
import ContactCTA from "../components/home/ContactCTA.jsx";
import JsonLd from "../components/common/JsonLd.jsx";
import NewsEvents from "../components/home/NewsEvents.jsx";

export default function Home() {
  return (
    <main className="bg-slate-950">
      {/* ✅ JSON-LD SEO */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Marlbo Trading Company",
          url: "https://www.marlbo.net/",
          sameAs: ["https://buymarlbo.com/"],
        }}
      />

      <Hero />
      <SmartSearch />
      <WhoWeAre />
      <WhatWeDo />
      <Industries />
      <Brands />
      <NewsEvents/>
      <DynamicCards />
      <FAQ />
      <ContactCTA />
    </main>
  );
}
