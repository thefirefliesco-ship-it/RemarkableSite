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
    "ISRO",
    "Google",
    "Twilio",
    "Okta",
    "Wells Fargo",
    "Tally",
    "Adobe",
    "Bosch",
  ];

  // Duplicate for seamless loop
  const allClients = [...clients, ...clients];

  return (
    <section id="clients" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-8 text-gradient"
            variants={itemVariants}
            data-testid="clients-title"
          >
            Trusted by Industry Leaders
          </motion.h2>
          <motion.p
            className="text-lg text-black max-w-2xl mx-auto font-medium"
            variants={itemVariants}
            data-testid="clients-description"
          >
            Working with innovative companies and industry leaders worldwide
          </motion.p>
        </motion.div>

        {/* Infinite Scrolling Carousel */}
        <div className="relative">
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [0, -50 * clients.length + '%'],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {allClients.map((client, index) => (
                <div
                  key={`${client}-${index}`}
                  className="card-glass px-12 py-8 rounded-2xl flex items-center justify-center min-w-[250px]"
                  data-testid={`client-card-${index % clients.length}`}
                >
                  <span className="text-2xl font-bold text-gradient whitespace-nowrap">
                    {client}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
