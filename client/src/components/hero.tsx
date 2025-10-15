import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax effects for gradient blobs
  const blob1Y = useTransform(scrollY, [0, 500], [0, 150]);
  const blob2Y = useTransform(scrollY, [0, 500], [0, -100]);
  const blob3Y = useTransform(scrollY, [0, 500], [0, 200]);

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background that follows cursor */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(89, 124, 255, 0.15), transparent 60%)`,
        }}
      />

      {/* Parallax floating blobs */}
      <motion.div
        className="floating-blob"
        style={{
          width: '500px',
          height: '500px',
          background: 'linear-gradient(135deg, #597cff, #4700c2)',
          top: '10%',
          left: '10%',
          y: blob1Y,
        }}
      />
      <motion.div
        className="floating-blob"
        style={{
          width: '400px',
          height: '400px',
          background: 'linear-gradient(135deg, #4700c2, #597cff)',
          top: '60%',
          right: '15%',
          y: blob2Y,
        }}
      />
      <motion.div
        className="floating-blob"
        style={{
          width: '350px',
          height: '350px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          bottom: '20%',
          left: '20%',
          y: blob3Y,
        }}
      />

      {/* Pulsing orbs with parallax */}
      <motion.div
        className="pulsing-orb"
        style={{
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(89, 124, 255, 0.4), transparent)',
          top: '30%',
          right: '30%',
          y: useTransform(scrollY, [0, 500], [0, -80]),
        }}
      />
      <motion.div
        className="pulsing-orb"
        style={{
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(118, 75, 162, 0.3), transparent)',
          bottom: '40%',
          left: '25%',
          y: useTransform(scrollY, [0, 500], [0, 120]),
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-6 py-3 card-glass mb-8 rounded-full"
              whileHover={{ scale: 1.05 }}
              data-testid="hero-badge"
            >
              <Sparkles size={20} className="text-blue-600" strokeWidth={1.5} />
              <span className="text-black font-semibold">Creating Remarkable Experiences</span>
            </motion.div>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            data-testid="hero-title"
          >
            <span className="text-gradient">Transform Events</span>
            <br />
            Into Experiences
          </motion.h1>

          <motion.div
            className="relative inline-block mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className="text-xl md:text-2xl text-black font-medium max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
              From MICE to brand activations and entertainment spectacles, we craft immersive experiences that captivate, engage, and inspire audiences worldwide.
            </p>
            <motion.div
              className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 h-1 rounded-full"
              style={{
                width: '60%',
                background: 'linear-gradient(90deg, transparent, #597cff, #4700c2, transparent)',
              }}
              animate={{
                scaleX: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.button
              className="btn-gradient text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              data-testid="button-cta"
            >
              Get Started
            </motion.button>
            <motion.button
              className="px-8 py-4 rounded-full border-2 border-blue-600 text-blue-600 font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("work")}
              data-testid="button-secondary"
            >
              View Our Work
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              className="w-6 h-10 border-2 border-blue-600 rounded-full p-1"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <motion.div
                className="w-1.5 h-1.5 bg-blue-600 rounded-full mx-auto"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
