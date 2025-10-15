import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Remarkable Entertainments transformed our product launch into an unforgettable experience. Their innovative use of technology and attention to detail exceeded all expectations.",
      name: "John Smith",
      position: "CEO, Tech Innovations",
      company: "Tech Innovations",
      initials: "JS",
      testId: "testimonial-john"
    },
    {
      quote: "The team's expertise in phygital events helped us reach a global audience like never before. Absolutely remarkable execution from start to finish.",
      name: "Maria Johnson",
      position: "Marketing Director",
      company: "Global Corp",
      initials: "MJ",
      testId: "testimonial-maria"
    },
    {
      quote: "Working with Remarkable Entertainments was a game-changer for our annual conference. Their creative solutions and flawless execution made it our most successful event yet.",
      name: "Robert Wilson",
      position: "Event Manager",
      company: "Fortune 500",
      initials: "RW",
      testId: "testimonial-robert"
    },
  ];

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-5xl md:text-6xl font-bold mb-8 text-gradient"
            data-testid="testimonials-title"
          >
            Testimonials
          </h2>
          <p
            className="text-lg text-black max-w-2xl mx-auto font-medium"
            data-testid="testimonials-description"
          >
            What our clients say about working with us
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Testimonial Cards - Stacked Design */}
          <div className="relative min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="card-glass p-12 rounded-3xl text-center relative"
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -50 }}
                transition={{ duration: 0.5 }}
                data-testid={testimonials[activeIndex].testId}
              >
                <Quote size={48} className="mx-auto mb-6 text-blue-600" strokeWidth={1.5} />
                
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      fill="#597cff"
                      className="text-blue-600"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                <p className="text-xl md:text-2xl text-black italic mb-8 leading-relaxed font-medium">
                  "{testimonials[activeIndex].quote}"
                </p>

                <div className="flex items-center justify-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mr-4 text-white font-bold text-xl"
                    style={{
                      background: 'linear-gradient(135deg, #597cff, #4700c2)',
                    }}
                  >
                    {testimonials[activeIndex].initials}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-black">{testimonials[activeIndex].name}</h4>
                    <p className="text-gray-600 font-medium">{testimonials[activeIndex].position}</p>
                    <p className="text-gray-500 text-sm">{testimonials[activeIndex].company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 btn-gradient p-3 rounded-full"
            data-testid="testimonial-prev"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 btn-gradient p-3 rounded-full"
            data-testid="testimonial-next"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === activeIndex
                    ? 'w-12 h-3'
                    : 'w-3 h-3'
                }`}
                style={{
                  background: index === activeIndex
                    ? 'linear-gradient(135deg, #597cff, #4700c2)'
                    : '#d1d5db',
                }}
                data-testid={`carousel-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
