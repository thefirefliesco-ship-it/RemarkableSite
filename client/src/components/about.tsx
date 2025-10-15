import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Sparkles, Users2, LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  number: string;
  stats: string;
  color: string;
  testId: string;
}

interface PillarCardProps {
  pillar: Pillar;
  index: number;
  isInView: boolean;
}

function PillarCard({ pillar, index, isInView }: PillarCardProps) {
  return (
    <motion.div
      className="card-glass p-8 rounded-3xl text-center cursor-pointer relative overflow-hidden"
      whileHover={{ 
        y: -20,
        boxShadow: "0 25px 70px 0 rgba(102, 126, 234, 0.4)"
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Number Badge */}
      <div className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
        style={{
          background: `linear-gradient(135deg, ${pillar.color}20, ${pillar.color}10)`,
          color: pillar.color,
          border: `2px solid ${pillar.color}40`
        }}
      >
        {pillar.number}
      </div>

      {/* Icon with Animated Ring */}
      <motion.div
        className="relative mb-6 inline-block"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(135deg, ${pillar.color}10, transparent)`,
            filter: `blur(20px)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3 + index * 0.5,
            delay: index * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div
          className="relative w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${pillar.color}15, ${pillar.color}05)`,
            border: `2px solid ${pillar.color}30`
          }}
        >
          <pillar.icon 
            size={48} 
            className="text-blue-600" 
            strokeWidth={1} 
          />
        </div>
      </motion.div>

      <h3 className="text-3xl font-bold mb-4 text-gradient">{pillar.title}</h3>
      <p className="text-black leading-relaxed font-medium mb-6">{pillar.description}</p>
      
      {/* Stats Badge */}
      <motion.div
        className="inline-block px-6 py-2 rounded-full font-semibold text-sm"
        style={{
          background: `linear-gradient(135deg, ${pillar.color}, #4700c2)`,
          color: 'white',
          boxShadow: `0 4px 15px ${pillar.color}40`
        }}
        whileHover={{ scale: 1.05 }}
      >
        {pillar.stats}
      </motion.div>
    </motion.div>
  );
}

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
      icon: Target,
      title: "Experience",
      description: "Crafting high-impact experiences through strategic planning and flawless execution",
      number: "01",
      stats: "500+ Events",
      color: "#597cff",
      testId: "card-experience"
    },
    {
      icon: Sparkles,
      title: "Entertainment",
      description: "Delivering captivating entertainment and public events that engage audiences",
      number: "02",
      stats: "1M+ Attendees",
      color: "#4700c2",
      testId: "card-entertainment"
    },
    {
      icon: Users2,
      title: "Engagement",
      description: "Connecting brands and audiences through memorable and measurable interactions",
      number: "03",
      stats: "98% Satisfaction",
      color: "#597cff",
      testId: "card-engagement"
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#597cff" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-8 text-gradient"
            variants={itemVariants}
            data-testid="about-title"
          >
            Our Philosophy
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-black mb-6 leading-relaxed font-medium"
            variants={itemVariants}
            data-testid="about-description"
          >
            Remarkable is a full-service event and experiential marketing company. We specialize in crafting high-impact experiences that bring brands and audiences together through strategic planning, creative execution, and seamless production.
          </motion.p>
        </motion.div>

        {/* Core Pillars - Triangular Infographic */}
        <div className="relative max-w-7xl mx-auto min-h-[800px]">
          {/* Triangle Connecting Lines */}
          <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            <defs>
              <linearGradient id="triangleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#597cff', stopOpacity: 0.3 }} />
                <stop offset="100%" style={{ stopColor: '#4700c2', stopOpacity: 0.3 }} />
              </linearGradient>
            </defs>
            {/* Triangle Lines - connecting the three points */}
            <motion.line
              x1="50%" y1="15%" x2="20%" y2="75%"
              stroke="url(#triangleGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.line
              x1="50%" y1="15%" x2="80%" y2="75%"
              stroke="url(#triangleGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.7 }}
            />
            <motion.line
              x1="20%" y1="75%" x2="80%" y2="75%"
              stroke="url(#triangleGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.9 }}
            />
          </svg>
          
          <motion.div
            className="relative"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Top Pillar - Experience (centered) */}
            <motion.div
              className="relative mb-12 lg:mb-16 flex justify-center"
              variants={itemVariants}
              data-testid={pillars[0].testId}
            >
              <div className="w-full max-w-md relative z-10">
                <PillarCard pillar={pillars[0]} index={0} isInView={isInView} />
              </div>
            </motion.div>

            {/* Bottom Two Pillars - Entertainment & Engagement */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16 max-w-5xl mx-auto">
              <motion.div
                className="relative"
                variants={itemVariants}
                data-testid={pillars[1].testId}
              >
                <PillarCard pillar={pillars[1]} index={1} isInView={isInView} />
              </motion.div>

              <motion.div
                className="relative"
                variants={itemVariants}
                data-testid={pillars[2].testId}
              >
                <PillarCard pillar={pillars[2]} index={2} isInView={isInView} />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Decorative Element */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/30">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white"
                  style={{
                    background: `linear-gradient(${135 + i * 30}deg, #597cff, #4700c2)`,
                  }}
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-gradient">
              Trusted by 200+ Global Brands
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
