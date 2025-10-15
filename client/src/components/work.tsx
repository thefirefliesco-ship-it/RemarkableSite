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
    <section id="work" className="py-24 relative" ref={ref}>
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
            data-testid="work-title"
          >
            Our Work
          </motion.h2>
          <motion.p
            className="text-lg text-black max-w-2xl mx-auto font-medium"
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
            {caseStudies.map((study) => (
              <div key={study.id} className="w-full md:w-1/3 flex-shrink-0 px-4">
                <motion.div
                  className="card-glass rounded-3xl overflow-hidden cursor-pointer"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => goToCaseStudy(study.id)}
                  data-testid={`case-study-card-${study.id}`}
                >
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-56 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-gradient">
                      {study.title}
                    </h3>
                    <p className="text-gray-700 mb-4 line-clamp-3 font-medium">{study.shortDescription}</p>
                    <motion.button
                      className="text-blue-600 hover:text-blue-700 font-bold transition-colors flex items-center"
                      whileHover={{ x: 5 }}
                      data-testid={`view-case-study-${study.id}`}
                    >
                      View Case Study
                      <ArrowRight className="ml-2" size={18} strokeWidth={1.5} />
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* Carousel Controls */}
          <motion.button
            className="absolute left-4 top-1/2 transform -translate-y-1/2 btn-gradient p-3 rounded-full z-10"
            onClick={previousSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="carousel-prev"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </motion.button>
          <motion.button
            className="absolute right-4 top-1/2 transform -translate-y-1/2 btn-gradient p-3 rounded-full z-10"
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="carousel-next"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </motion.button>

          {/* Carousel Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide 
                    ? "w-10 h-3" 
                    : "w-3 h-3"
                }`}
                style={{
                  background: index === currentSlide
                    ? 'linear-gradient(135deg, #597cff, #4700c2)'
                    : '#d1d5db',
                }}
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
