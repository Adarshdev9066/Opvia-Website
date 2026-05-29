import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyOpvia from "@/components/WhyOpvia";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import BottomCTA from "@/components/BottomCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyOpvia />
        <Stats />
        <Process />
        <Services />
        <Pricing />
        <Testimonials />
        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}
