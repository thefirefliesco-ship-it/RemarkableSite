import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

export default function Testimonials() {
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

  const testimonials = [
    {
      quote: "Remarkable Entertainments transformed our product launch into an unforgettable experience. Their innovative use of technology and attention to detail exceeded all expectations.",
      name: "John Smith",
      position: "CEO, Tech Innovations",
      initials: "JS",
      testId: "testimonial-john"
    },
    {
      quote: "The team's expertise in phygital events helped us reach a global audience like never before. Absolutely remarkable execution from start to finish.",
      name: "Maria Johnson",
      position: "Marketing Director, Global Corp",
      initials: "MJ",
      testId: "testimonial-maria"
    },
    {
      quote: "Working with Remarkable Entertainments was a game-changer for our annual conference. Their creative solutions and flawless execution made it our most successful event yet.",
      name: "Robert Wilson",
      position: "Event Manager, Fortune 500",
      initials: "RW",
      testId: "testimonial-robert"
    },
  ];

  return (
    <section id="testimonials" className="py-20 relative" ref={ref}>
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
            data-testid="testimonials-title"
          >
            Testimonials
          </motion.h2>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
            data-testid="testimonials-description"
          >
            What our clients say about working with us
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="card-glass p-8 rounded-xl hover-glow transition-all duration-300 group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              data-testid={testimonial.testId}
            >
              <div className="mb-6">
                <motion.div
                  className="flex text-yellow-400 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 + i * 0.1 }}
                    >
                      <Star size={20} fill="currentColor" />
                    </motion.div>
                  ))}
                </motion.div>
                <motion.p
                  className="text-gray-300 mb-6 italic leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  "{testimonial.quote}"
                </motion.p>
              </div>
              <motion.div
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-white font-bold">{testimonial.initials}</span>
                </motion.div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.position}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
