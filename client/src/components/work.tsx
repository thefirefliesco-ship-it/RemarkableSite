import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { caseStudies } from "@/lib/case-studies";

export default function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [, setLocation] = useLocation();

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % caseStudies.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const goToCaseStudy = (id: string) => {
    setLocation(`/case-study/${id}`);
  };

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
    <section id="work" className="py-20 relative" ref={ref}>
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
            data-testid="work-title"
          >
            Our Work
          </motion.h2>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
            data-testid="work-description"
          >
            Explore our portfolio of remarkable events and experiences that have captivated audiences worldwide
          </motion.p>
        </motion.div>

        {/* Carousel Container */}
        <motion.div
          className="relative overflow-hidden"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentSlide * (100 / 3)}%)`,
            }}
            data-testid="carousel-track"
          >
            {caseStudies.map((study, index) => (
              <div key={study.id} className="w-full md:w-1/3 flex-shrink-0 px-4">
                <motion.div
                  className="card-glass rounded-xl overflow-hidden hover-glow group cursor-pointer"
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => goToCaseStudy(study.id)}
                  data-testid={`case-study-card-${study.id}`}
                >
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-gray-400 mb-4 line-clamp-3">{study.shortDescription}</p>
                    <motion.button
                      className="text-purple-400 hover:text-purple-300 font-semibold transition-colors flex items-center group"
                      whileHover={{ x: 5 }}
                      data-testid={`view-case-study-${study.id}`}
                    >
                      View Case Study
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Carousel Controls */}
          <motion.button
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10"
            onClick={previousSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="carousel-prev"
          >
            <ChevronLeft size={20} />
          </motion.button>
          <motion.button
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10"
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="carousel-next"
          >
            <ChevronRight size={20} />
          </motion.button>

          {/* Carousel Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-purple-400" : "bg-white/30"
                }`}
                onClick={() => setCurrentSlide(index)}
                data-testid={`carousel-dot-${index}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
