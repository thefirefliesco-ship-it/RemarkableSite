import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building, Handshake, Rocket, CircuitBoard } from "lucide-react";

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const services = [
    {
      icon: Building,
      title: "MICE",
      description: "Meetings, Incentives, Conferences & Exhibitions designed to drive business success and engagement",
      color: "text-purple-400",
      testId: "service-mice"
    },
    {
      icon: Handshake,
      title: "Corporate Events",
      description: "Professional gatherings that strengthen relationships and celebrate corporate milestones",
      color: "text-blue-400",
      testId: "service-corporate"
    },
    {
      icon: Rocket,
      title: "Launch & Exhibitions",
      description: "Product launches and exhibitions that create buzz and showcase innovation",
      color: "text-purple-400",
      testId: "service-launch"
    },
    {
      icon: CircuitBoard,
      title: "Phygital Events",
      description: "Hybrid experiences combining physical and digital elements for maximum impact",
      color: "text-blue-400",
      testId: "service-phygital"
    },
  ];

  return (
    <section id="services" className="py-20 relative" ref={ref}>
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
            data-testid="services-title"
          >
            What We Do
          </motion.h2>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
            data-testid="services-description"
          >
            From intimate corporate gatherings to large-scale exhibitions, we deliver comprehensive event solutions
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card-glass p-8 rounded-xl hover-glow transition-all duration-300 text-center group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              data-testid={service.testId}
            >
              <motion.div
                className="mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <service.icon size={60} className={`mx-auto ${service.color}`} />
              </motion.div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
