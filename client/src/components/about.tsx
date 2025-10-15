import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Target, Sparkles, Users2, LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  stats: string;
  color: string;
  testId: string;
}

interface PillarIconProps {
  pillar: Pillar;
  index: number;
  isInView: boolean;
  position: 'top' | 'bottom-left' | 'bottom-right';
}

function PillarIcon({ pillar, index, isInView, position }: PillarIconProps) {
  const [isHovered, setIsHovered] = useState(false);

  const positionClasses = {
    'top': 'top-[10%] left-1/2 -translate-x-1/2',
    'bottom-left': 'bottom-[15%] left-[15%]',
    'bottom-right': 'bottom-[15%] right-[15%]'
  };

  return (
    <motion.div
      className={`absolute ${positionClasses[position]} z-10`}
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      data-testid={pillar.testId}
    >
      <div className="relative text-center">
        {/* Icon Circle */}
        <motion.div
          className="relative mx-auto mb-3 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${pillar.color}20, ${pillar.color}05)`,
            border: `2px solid ${pillar.color}`,
            boxShadow: `0 0 30px ${pillar.color}40`
          }}
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `linear-gradient(135deg, ${pillar.color}10, transparent)`,
              filter: `blur(15px)`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2 + index * 0.3,
              delay: index * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <pillar.icon 
            size={36} 
            className="text-blue-600 relative z-10" 
            strokeWidth={1} 
          />
        </motion.div>

        {/* Title */}
        <motion.h3 
          className="text-xl font-bold text-gradient cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          {pillar.title}
        </motion.h3>

        {/* Description on Hover */}
        <motion.div
          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 card-glass p-4 rounded-2xl"
          initial={{ opacity: 0, y: -10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : -10,
            pointerEvents: isHovered ? 'auto' : 'none'
          }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-sm text-black leading-relaxed font-medium">
            {pillar.description}
          </p>
        </motion.div>
      </div>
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

  const pillars: Pillar[] = [
    {
      icon: Target,
      title: "Experience",
      description: "Crafting high-impact experiences through strategic planning and flawless execution",
      stats: "500+ Events Delivered",
      color: "#597cff",
      testId: "card-experience"
    },
    {
      icon: Sparkles,
      title: "Entertainment",
      description: "Delivering captivating entertainment and public events that engage audiences",
      stats: "1M+ Attendees Reached",
      color: "#4700c2",
      testId: "card-entertainment"
    },
    {
      icon: Users2,
      title: "Engagement",
      description: "Connecting brands and audiences through memorable and measurable interactions",
      stats: "98% Client Satisfaction",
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
        <div className="relative max-w-5xl mx-auto h-[600px] mb-16">
          {/* Triangle with Rounded Corners */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="triangleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#597cff', stopOpacity: 0.6 }} />
                <stop offset="100%" style={{ stopColor: '#4700c2', stopOpacity: 0.6 }} />
              </linearGradient>
            </defs>
            {/* Triangle Lines - connecting the three points */}
            <motion.line
              x1="50%" y1="12%" x2="18%" y2="82%"
              stroke="url(#triangleGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
            <motion.line
              x1="50%" y1="12%" x2="82%" y2="82%"
              stroke="url(#triangleGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5 }}
            />
            <motion.line
              x1="18%" y1="82%" x2="82%" y2="82%"
              stroke="url(#triangleGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.7 }}
            />
            
            {/* Rounded Corners */}
            <motion.circle cx="50%" cy="12%" r="8" fill="url(#triangleGradient)"
              initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.9, duration: 0.3 }} />
            <motion.circle cx="18%" cy="82%" r="8" fill="url(#triangleGradient)"
              initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1.0, duration: 0.3 }} />
            <motion.circle cx="82%" cy="82%" r="8" fill="url(#triangleGradient)"
              initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1.1, duration: 0.3 }} />
          </svg>

          {/* Animated Blobs Moving Along Triangle - Clockwise */}
          {[0, 1, 2].map((index) => {
            const positions = [
              // Top corner - clockwise: Top → Bottom-right → Bottom-left → Top
              [{ x: '50%', y: '12%' }, { x: '82%', y: '82%' }, { x: '18%', y: '82%' }],
              // Bottom-right corner - clockwise: Bottom-right → Bottom-left → Top → Bottom-right
              [{ x: '82%', y: '82%' }, { x: '18%', y: '82%' }, { x: '50%', y: '12%' }],
              // Bottom-left corner - clockwise: Bottom-left → Top → Bottom-right → Bottom-left
              [{ x: '18%', y: '82%' }, { x: '50%', y: '12%' }, { x: '82%', y: '82%' }],
            ];
            
            return (
              <motion.div
                key={index}
                className="absolute w-6 h-6 rounded-full pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${pillars[index].color}, #4700c2)`,
                  boxShadow: `0 0 20px ${pillars[index].color}`,
                  left: '50%',
                  top: '12%',
                  x: '-50%',
                  y: '-50%',
                }}
                animate={isInView ? {
                  left: [
                    positions[index][0].x,
                    positions[index][1].x,
                    positions[index][2].x,
                    positions[index][0].x,
                  ],
                  top: [
                    positions[index][0].y,
                    positions[index][1].y,
                    positions[index][2].y,
                    positions[index][0].y,
                  ],
                } : {}}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "linear",
                  delay: index * 3,
                }}
              />
            );
          })}
          
          {/* Pillar Icons at Triangle Corners */}
          <PillarIcon pillar={pillars[0]} index={0} isInView={isInView} position="top" />
          <PillarIcon pillar={pillars[1]} index={1} isInView={isInView} position="bottom-left" />
          <PillarIcon pillar={pillars[2]} index={2} isInView={isInView} position="bottom-right" />
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.3 + index * 0.1, duration: 0.6 }}
            >
              <div className="inline-block px-8 py-4 rounded-full font-bold text-lg"
                style={{
                  background: `linear-gradient(135deg, ${pillar.color}, #4700c2)`,
                  color: 'white',
                  boxShadow: `0 8px 20px ${pillar.color}40`
                }}
              >
                {pillar.stats}
              </div>
            </motion.div>
          ))}
        </motion.div>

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
