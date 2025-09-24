import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Clients() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const clients = [
    "Fortune 500 Tech",
    "Global Financial",
    "Innovation Corp",
    "Tech Dynamics",
    "Future Systems",
    "Digital Solutions",
  ];

  return (
    <section id="clients" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-8 text-gradient"
            variants={itemVariants}
            data-testid="clients-title"
          >
            Trusted by Industry Leaders
          </motion.h2>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
            data-testid="clients-description"
          >
            Working with innovative companies and industry leaders worldwide
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {clients.map((client, index) => (
            <motion.div
              key={client}
              className="card-glass p-6 rounded-lg hover-glow transition-all duration-300 flex items-center justify-center h-20 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid={`client-card-${index}`}
            >
              <motion.span
                className="text-gray-400 font-semibold text-sm text-center group-hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                {client}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
