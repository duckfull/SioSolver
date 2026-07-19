import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import ClientsMarquee from "@/components/ClientsMarquee";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="relative">
        <Hero />
        <Stats />
        <Features />
        <Pricing />
        <ClientsMarquee />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}