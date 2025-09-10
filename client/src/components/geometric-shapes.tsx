import { motion } from "framer-motion";

export default function GeometricShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div
        className="geometric-shape w-32 h-32 absolute top-10 left-10"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="geometric-shape w-24 h-24 absolute top-1/3 right-20"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -180, -360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="geometric-shape w-40 h-40 absolute bottom-20 left-1/4"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 90, 180],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      <motion.div
        className="geometric-shape w-28 h-28 absolute bottom-1/3 right-10"
        animate={{
          y: [0, -18, 0],
          rotate: [0, -90, -180],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />
    </div>
  );
}
