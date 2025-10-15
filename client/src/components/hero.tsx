import { motion } from "framer-motion";

export default function Hero() {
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
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Floating Blob 1 */}
      <div 
        className="floating-blob"
        style={{
          background: 'linear-gradient(135deg, #667eea, #597cff)',
          width: '500px',
          height: '450px',
          top: '10%',
          left: '5%',
        }}
      />
      
      {/* Floating Blob 2 */}
      <div 
        className="floating-blob"
        style={{
          background: 'linear-gradient(135deg, #764ba2, #4700c2)',
          width: '500px',
          height: '450px',
          bottom: '10%',
          right: '5%',
          animationDelay: '5s',
        }}
      />

      {/* Pulsing Orb 1 */}
      <div 
        className="pulsing-orb"
        style={{
          background: 'linear-gradient(135deg, #597cff, #4700c2)',
          width: '300px',
          height: '250px',
          top: '15%',
          right: '10%',
        }}
      />

      {/* Pulsing Orb 2 */}
      <div 
        className="pulsing-orb"
        style={{
          background: 'linear-gradient(135deg, #764ba2, #667eea)',
          width: '300px',
          height: '250px',
          bottom: '20%',
          left: '8%',
          animationDelay: '2s',
        }}
      />

      <div className="container mx-auto px-6 text-center z-10 relative">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <span className="text-gradient block mb-4">Remarkable</span>
            <span className="text-gradient">Entertainments</span>
          </motion.h1>

          {/* Decorative Underline */}
          <motion.div
            className="w-48 h-1 mx-auto mb-8"
            style={{
              background: 'linear-gradient(90deg, #597cff, #4700c2)',
              borderRadius: '2px',
            }}
            initial={{ width: 0 }}
            animate={{ width: '12rem' }}
            transition={{ duration: 1, delay: 0.8 }}
          />

          <motion.p
            className="text-xl md:text-2xl text-black mb-12 leading-relaxed font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Crafting high-impact experiences that bring brands and audiences together
            <br />through strategic planning, creative execution, and seamless production
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <button
              className="btn-gradient text-lg"
              onClick={() => scrollToSection("services")}
              data-testid="button-explore-services"
            >
              Explore Our Services
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
