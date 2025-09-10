export interface CaseStudy {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: string;
  client: string;
  duration: string;
  results: string[];
  challenges: string[];
  solutions: string[];
  gallery: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "tech-innovation-summit",
    title: "Tech Innovation Summit",
    shortDescription: "A groundbreaking product launch featuring AR displays and interactive installations for a Fortune 500 tech company.",
    fullDescription: "We transformed a conventional product launch into an immersive technological experience that captivated over 2,000 industry leaders and media representatives. The event featured cutting-edge AR displays, interactive product demonstrations, and a phygital experience that seamlessly blended physical and digital interactions.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    category: "Product Launch",
    client: "Fortune 500 Tech Company",
    duration: "3 Days",
    results: [
      "2,000+ attendees across 3 days",
      "95% positive feedback rating",
      "$50M+ in generated leads",
      "200+ media mentions globally"
    ],
    challenges: [
      "Integrating complex AR technology seamlessly",
      "Managing high-profile attendee expectations",
      "Coordinating global media coverage",
      "Ensuring flawless technical execution"
    ],
    solutions: [
      "Custom AR application development with extensive testing",
      "Dedicated VIP experience tracks",
      "Multi-language press materials and streaming",
      "Redundant technical systems and expert support teams"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  },
  {
    id: "annual-corporate-gala",
    title: "Annual Corporate Gala",
    shortDescription: "An elegant evening celebrating corporate achievements with immersive lighting and entertainment experiences.",
    fullDescription: "A sophisticated celebration honoring corporate milestones and achievements, featuring world-class entertainment, immersive lighting design, and carefully curated experiences that reinforced company values while creating lasting memories for 500+ executives and stakeholders.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    category: "Corporate Event",
    client: "Global Financial Institution",
    duration: "1 Evening",
    results: [
      "500+ C-suite executives in attendance",
      "98% satisfaction rating",
      "Enhanced brand perception scores",
      "Strengthened stakeholder relationships"
    ],
    challenges: [
      "Creating an elegant yet engaging atmosphere",
      "Managing diverse dietary requirements",
      "Coordinating multiple entertainment acts",
      "Ensuring privacy and security for high-profile guests"
    ],
    solutions: [
      "Sophisticated lighting design with mood transitions",
      "Customized menu with multiple dietary options",
      "Seamless entertainment coordination and rehearsals",
      "Comprehensive security protocols and private entrances"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  },
  {
    id: "global-virtual-conference",
    title: "Global Virtual Conference",
    shortDescription: "A seamless phygital experience connecting 10,000+ participants across 50 countries with cutting-edge technology.",
    fullDescription: "We pioneered a revolutionary hybrid conference experience that seamlessly connected physical venues across major cities with virtual participants worldwide. The event featured real-time translation, interactive networking spaces, and immersive presentation technologies that made remote attendees feel as engaged as those physically present.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    category: "Phygital Conference",
    client: "International Technology Consortium",
    duration: "5 Days",
    results: [
      "10,000+ global participants",
      "50 countries represented",
      "99.2% technical uptime",
      "Reduced carbon footprint by 80%"
    ],
    challenges: [
      "Synchronizing multiple time zones",
      "Ensuring reliable global connectivity",
      "Creating engaging virtual networking",
      "Managing technical complexity at scale"
    ],
    solutions: [
      "Strategic session scheduling across time zones",
      "Redundant streaming infrastructure worldwide",
      "AI-powered networking and matchmaking",
      "24/7 technical support in multiple languages"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    ]
  }
];

export function getCaseStudyById(id: string): CaseStudy | undefined {
  return caseStudies.find(study => study.id === id);
}
