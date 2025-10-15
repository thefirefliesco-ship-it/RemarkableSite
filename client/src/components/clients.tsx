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
    { name: "ISRO", logo: "🚀" },
    { name: "Google", logo: "G" },
    { name: "Twilio", logo: "T" },
    { name: "Okta", logo: "O" },
    { name: "Wells Fargo", logo: "WF" },
    { name: "Tally", logo: "T" },
    { name: "Adobe", logo: "A" },
    { name: "Bosch", logo: "B" },
  ];

  // Triple the array for truly seamless infinite scroll
  const extendedClients = [...clients, ...clients, ...clients];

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
          <div className="flex overflow-hidden mask-gradient">
            <motion.div
              className="flex gap-8"
              animate={{
                x: [0, `-${(100 / 3)}%`],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              style={{ width: "fit-content" }}
            >
              {extendedClients.map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="card-glass px-12 py-10 rounded-2xl flex flex-col items-center justify-center min-w-[220px] group hover:scale-105 transition-transform duration-300"
                  data-testid={`client-card-${index % clients.length}`}
                >
                  <div className="text-5xl mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">
                    {client.logo}
                  </div>
                  <span className="text-xl font-bold text-black group-hover:text-gradient transition-all duration-300">
                    {client.name}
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
