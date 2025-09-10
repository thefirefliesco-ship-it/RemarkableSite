import GeometricShapes from "@/components/geometric-shapes";
import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Work from "@/components/work";
import Clients from "@/components/clients";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <GeometricShapes />
      <Header />
      <Hero />
      <About />
      <Services />
      <Work />
      <Clients />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
