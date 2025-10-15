import { motion } from "framer-motion";

export default function DecorativeElements() {
  // Jellyfish-like movement: pulsing vertical motion with gentle horizontal drift
  const jellyfishVariants = {
    animate: {
      x: [
        '0vw', '20vw', '50vw', '70vw', '90vw', '70vw', '40vw', '10vw', '0vw'
      ],
      y: [
        '10vh', '30vh', '20vh', '45vh', '25vh', '50vh', '35vh', '15vh', '10vh'
      ],
      scale: [1, 1.3, 1.1, 1.4, 1.2, 1.5, 1.1, 1.2, 1],
      opacity: [0.25, 0.35, 0.3, 0.4, 0.3, 0.35, 0.25, 0.3, 0.25],
    }
  };

  const secondaryJellyfishVariants = {
    animate: {
      x: [
        '90vw', '70vw', '50vw', '30vw', '10vw', '25vw', '45vw', '65vw', '90vw'
      ],
      y: [
        '70vh', '50vh', '60vh', '40vh', '55vh', '30vh', '45vh', '65vh', '70vh'
      ],
      scale: [1.2, 1.4, 1.1, 1.3, 1, 1.2, 1.4, 1.1, 1.2],
      opacity: [0.2, 0.3, 0.25, 0.35, 0.2, 0.3, 0.25, 0.2, 0.2],
    }
  };

  return (
    <>
      {/* Abstract Jellyfish-like Blob - Main */}
      <motion.div
        className="absolute pointer-events-none z-0"
        style={{
          width: '450px',
          height: '500px',
          background: 'radial-gradient(ellipse at center, #597cff 0%, #4700c2 50%, transparent 70%)',
          filter: 'blur(90px)',
          borderRadius: '60% 40% 50% 50% / 40% 50% 50% 60%',
        }}
        variants={jellyfishVariants}
        animate="animate"
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary Jellyfish-like Blob for Depth */}
      <motion.div
        className="absolute pointer-events-none z-0"
        style={{
          width: '380px',
          height: '420px',
          background: 'radial-gradient(ellipse at center, #4700c2 0%, #597cff 50%, transparent 70%)',
          filter: 'blur(80px)',
          borderRadius: '50% 50% 40% 60% / 50% 60% 40% 50%',
        }}
        variants={secondaryJellyfishVariants}
        animate="animate"
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 8,
        }}
      />

      {/* Geometric Shapes */}
      <div className="absolute top-1/4 left-10 w-16 h-16 border-2 border-blue-200 rotate-45 opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 right-32 w-12 h-12 border-2 border-purple-200 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/3 right-20 w-20 h-20 border-2 border-blue-300 rotate-12 opacity-15 pointer-events-none" />
      
      {/* Dot Pattern */}
      <div className="absolute top-1/3 right-10 grid grid-cols-3 gap-2 opacity-10 pointer-events-none">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-blue-600" />
        ))}
      </div>

      <div className="absolute bottom-1/4 left-1/4 grid grid-cols-3 gap-2 opacity-10 pointer-events-none">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-purple-600" />
        ))}
      </div>

      {/* Gradient Lines */}
      <div
        className="absolute top-0 right-1/4 w-px h-64 opacity-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #597cff, transparent)',
        }}
      />
      
      <div
        className="absolute bottom-0 left-1/3 w-px h-48 opacity-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, transparent, #4700c2, transparent)',
        }}
      />
    </>
  );
}
