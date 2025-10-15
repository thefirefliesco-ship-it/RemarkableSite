import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Clients from "@/components/clients";
import Testimonials from "@/components/testimonials";
import BlogsAndCaseStudies from "@/components/blogs-case-studies";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import BackgroundEffects from "@/components/background-effects";
import DecorativeElements from "@/components/decorative-elements";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <BackgroundEffects />
      <DecorativeElements />
      <Header />
      <Hero />
      <About />
      <Services />
      <Clients />
      <Testimonials />
      <BlogsAndCaseStudies />
      <Contact />
      <Footer />
    </div>
  );
}
