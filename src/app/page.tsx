import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import CheatDayHighlight from "@/components/CheatDayHighlight";
import Testimonials from "@/components/Testimonials";
import LocationMap from "@/components/LocationMap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <MenuSection />
      <CheatDayHighlight />
      <Testimonials />
      <LocationMap />
      <Footer />
    </main>
  );
}
