import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { UsersRound, Sparkles, Music, X } from "lucide-react";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  testId: string;
  subServices: { icon: string; name: string }[];
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [selectedService, setSelectedService] = useState<Service | null>(null);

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

  const services: Service[] = [
    {
      icon: UsersRound,
      title: "MICE",
      description: "We design and manage Meetings, Incentives, Conferences, and Exhibitions that bring people together with purpose. From boardrooms to ballrooms, our focus is on flawless execution and impactful engagement.",
      color: "text-blue-600",
      testId: "service-mice",
      subServices: [
        { icon: "🎤", name: "Conferences" },
        { icon: "🏢", name: "Corporate Events" },
        { icon: "✈️", name: "Incentive Travel" },
        { icon: "🎪", name: "Exhibitions" },
        { icon: "🤝", name: "Team Building" },
        { icon: "📊", name: "AGMs" },
      ]
    },
    {
      icon: Sparkles,
      title: "Brand Experience",
      description: "We create immersive brand experiences that connect audiences with ideas. Whether it's a launch, activation, or campaign, our goal is to make every interaction memorable and measurable.",
      color: "text-purple-600",
      testId: "service-brand",
      subServices: [
        { icon: "🚀", name: "Product Launches" },
        { icon: "⚡", name: "Brand Activations" },
        { icon: "📢", name: "BTL Campaigns" },
        { icon: "🎨", name: "Trade Shows" },
        { icon: "💫", name: "Experiential Marketing" },
        { icon: "🛣️", name: "Roadshows" },
      ]
    },
    {
      icon: Music,
      title: "Entertainment Events",
      description: "We curate large-scale entertainment and public events that captivate audiences. From concerts to festivals, we blend creativity and logistics to deliver seamless, high-energy experiences.",
      color: "text-blue-600",
      testId: "service-entertainment",
      subServices: [
        { icon: "🎵", name: "Concerts & Live Shows" },
        { icon: "⭐", name: "Celebrity Shows" },
        { icon: "🎓", name: "College Fests" },
        { icon: "🏛️", name: "Government Projects" },
        { icon: "🎉", name: "Festivals" },
        { icon: "🏆", name: "Sports Events" },
      ]
    },
  ];

  return (
    <>
      <section id="services" className="py-24 relative" ref={ref}>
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
              data-testid="services-title"
            >
              What We Do
            </motion.h2>
            <motion.p
              className="text-lg text-black max-w-2xl mx-auto font-medium"
              variants={itemVariants}
              data-testid="services-description"
            >
              From strategic MICE events to immersive brand experiences and captivating entertainment, we deliver comprehensive solutions
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                className="card-glass p-10 rounded-3xl text-center cursor-pointer"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedService(service)}
                data-testid={service.testId}
              >
                <motion.div
                  className="mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon size={64} className={`mx-auto ${service.color}`} strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-gradient">{service.title}</h3>
                <p className="text-black leading-relaxed font-medium mb-6">{service.description}</p>
                <span className="text-blue-600 font-semibold">View Details →</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService && (
        <motion.div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedService(null)}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          
          <motion.div
            className="relative bg-white/95 backdrop-blur-md rounded-3xl p-8 md:p-12 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
            }}
          >
            <button
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
              onClick={() => setSelectedService(null)}
              data-testid="modal-close"
            >
              <X size={24} className="text-black" strokeWidth={1.5} />
            </button>

            <div className="text-center mb-8">
              <selectedService.icon size={80} className={`mx-auto mb-6 ${selectedService.color}`} strokeWidth={1.5} />
              <h3 className="text-4xl font-bold text-gradient mb-4">{selectedService.title}</h3>
              <p className="text-lg text-black font-medium">{selectedService.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {selectedService.subServices.map((sub, index) => (
                <motion.div
                  key={index}
                  className="card-glass p-6 rounded-2xl text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl mb-3">{sub.icon}</div>
                  <p className="text-black font-semibold text-sm">{sub.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
