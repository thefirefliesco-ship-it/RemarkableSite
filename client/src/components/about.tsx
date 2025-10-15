import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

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

  const pillars = [
    {
      icon: "🎯",
      title: "Experience",
      description: "Crafting high-impact experiences through strategic planning and flawless execution",
      testId: "card-experience"
    },
    {
      icon: "🎭",
      title: "Entertainment",
      description: "Delivering captivating entertainment and public events that engage audiences",
      testId: "card-entertainment"
    },
    {
      icon: "💫",
      title: "Engagement",
      description: "Connecting brands and audiences through memorable and measurable interactions",
      testId: "card-engagement"
    },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-8 text-gradient"
            variants={itemVariants}
            data-testid="about-title"
          >
            About Us
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-black mb-6 leading-relaxed font-medium"
            variants={itemVariants}
            data-testid="about-description"
          >
            Remarkable is a full-service event and experiential marketing company. We specialize in crafting high-impact experiences that bring brands and audiences together through strategic planning, creative execution, and seamless production.
          </motion.p>
        </motion.div>

        {/* Core Pillars */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              className="card-glass p-10 rounded-3xl text-center cursor-pointer"
              variants={itemVariants}
              whileHover={{ 
                y: -15,
                boxShadow: "0 20px 60px 0 rgba(102, 126, 234, 0.35)"
              }}
              data-testid={pillar.testId}
            >
              <div className="text-6xl mb-6">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gradient">{pillar.title}</h3>
              <p className="text-black leading-relaxed font-medium">{pillar.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
