import { motion } from "framer-motion";

export default function DecorativeElements() {
  return (
    <>
      {/* Main Animated Blue Blob - More Prominent */}
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none z-0"
        style={{
          background: 'linear-gradient(135deg, #597cff, #4700c2)',
          filter: 'blur(80px)',
          opacity: 0.3,
        }}
        animate={{
          x: ['-10vw', '110vw', '-10vw'],
          y: ['-10vh', '110vh', '50vh', '-10vh'],
          scale: [1, 1.5, 1.2, 1],
          opacity: [0.2, 0.4, 0.35, 0.2],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Secondary Blob for Depth */}
      <motion.div
        className="absolute w-80 h-80 rounded-full pointer-events-none z-0"
        style={{
          background: 'linear-gradient(225deg, #4700c2, #597cff)',
          filter: 'blur(70px)',
          opacity: 0.25,
        }}
        animate={{
          x: ['110vw', '-10vw', '110vw'],
          y: ['110vh', '-10vh', '60vh', '110vh'],
          scale: [1.2, 1, 1.4, 1.2],
          opacity: [0.15, 0.35, 0.25, 0.15],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
          delay: 5,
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
