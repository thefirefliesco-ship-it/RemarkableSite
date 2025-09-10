import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Users, Star } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-8 text-gradient"
            variants={itemVariants}
            data-testid="about-title"
          >
            About Us
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed"
            variants={itemVariants}
            data-testid="about-description"
          >
            We are pioneers in the entertainment industry, blending cutting-edge technology with creative excellence to deliver unforgettable experiences. Our team of visionaries transforms concepts into reality, pushing the boundaries of what's possible in events and entertainment.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-3 gap-8 mt-12"
            variants={containerVariants}
          >
            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-innovation"
            >
              <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation First</h3>
              <p className="text-gray-400">Leveraging the latest technology to create groundbreaking experiences</p>
            </motion.div>

            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-team"
            >
              <div className="mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300">
                <Users size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Team</h3>
              <p className="text-gray-400">Industry veterans with decades of combined experience</p>
            </motion.div>

            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-excellence"
            >
              <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Star size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-400">Delivering nothing short of remarkable in every project</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
