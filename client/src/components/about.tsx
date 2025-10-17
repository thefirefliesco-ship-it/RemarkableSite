import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Sparkles, Users2, LucideIcon } from "lucide-react";

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  stats: string;
  color: string;
  testId: string;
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
      <div className="absolute inset-0 opacity-[0.07]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="topoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#597cff' }} />
              <stop offset="100%" style={{ stopColor: '#4700c2' }} />
            </linearGradient>
          </defs>
          
          {/* Topographic contour lines */}
          <path d="M-50,100 Q200,80 400,100 T800,100 T1200,100 T1600,100" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,180 Q200,160 400,180 T800,180 T1200,180 T1600,180" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,260 Q200,240 400,260 T800,260 T1200,260 T1600,260" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,340 Q200,320 400,340 T800,340 T1200,340 T1600,340" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,420 Q200,400 400,420 T800,420 T1200,420 T1600,420" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,500 Q200,480 400,500 T800,500 T1200,500 T1600,500" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          <path d="M-50,580 Q200,560 400,580 T800,580 T1200,580 T1600,580" fill="none" stroke="url(#topoGradient)" strokeWidth="1.5"/>
          
          {/* Organic flowing lines with more variation */}
          <path d="M-50,150 Q150,120 350,145 T700,150 T1050,145 T1400,150" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
          <path d="M-50,220 Q180,195 380,215 T760,220 T1140,215 T1520,220" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
          <path d="M-50,290 Q170,270 370,285 T740,290 T1110,285 T1480,290" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
          <path d="M-50,370 Q190,345 390,365 T780,370 T1170,365 T1560,370" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
          <path d="M-50,450 Q160,430 360,445 T720,450 T1080,445 T1440,450" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
          <path d="M-50,530 Q175,510 375,525 T750,530 T1125,525 T1500,530" fill="none" stroke="url(#topoGradient)" strokeWidth="1"/>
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

        {/* Core Pillars - Clean Horizontal Layout */}
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
              data-testid={pillar.testId}
            >
              {/* Icon Circle */}
              <motion.div
                className="relative mx-auto mb-4 w-24 h-24 rounded-full flex items-center justify-center"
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
                  size={42} 
                  className="text-blue-600 relative z-10" 
                  strokeWidth={1} 
                />
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gradient mb-3">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-black/70 leading-relaxed font-medium px-4">
                {pillar.description}
              </p>
            </motion.div>
          ))}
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
