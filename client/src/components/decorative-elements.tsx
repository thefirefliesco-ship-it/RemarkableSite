import { motion } from "framer-motion";

export default function DecorativeElements() {
  return (
    <>
      {/* Decorative Circles */}
      <motion.div
        className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #597cff, #4700c2)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-40 left-20 w-48 h-48 rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #4700c2, #597cff)',
          filter: 'blur(50px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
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
