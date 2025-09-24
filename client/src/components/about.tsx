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
            Remarkable is a full-service event and experiential marketing company. We specialize in crafting high-impact experiences that bring brands and audiences together through strategic planning, creative execution, and seamless production.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-3 gap-8 mt-12"
            variants={containerVariants}
          >
            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-experience"
            >
              <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Experience</h3>
              <p className="text-gray-400">Crafting high-impact experiences through strategic planning and flawless execution</p>
            </motion.div>

            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-entertainment"
            >
              <div className="mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300">
                <Users size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Entertainment</h3>
              <p className="text-gray-400">Delivering captivating entertainment and public events that engage audiences</p>
            </motion.div>

            <motion.div
              className="card-glass p-6 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid="card-engagement"
            >
              <div className="mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                <Star size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Engagement</h3>
              <p className="text-gray-400">Connecting brands and audiences through memorable and measurable interactions</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
