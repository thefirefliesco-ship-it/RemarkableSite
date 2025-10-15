export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
}

export const blogs: Blog[] = [
  {
    id: "phygital-events-future",
    title: "The Future of Phygital Events: Blending Physical and Digital Experiences",
    excerpt: "Discover how phygital events are revolutionizing the way brands connect with audiences by seamlessly merging physical and digital touchpoints.",
    content: `
      <p>In today's rapidly evolving event landscape, the lines between physical and digital experiences are blurring. Phygital events—a portmanteau of "physical" and "digital"—represent the future of audience engagement, offering the best of both worlds.</p>
      
      <h2>What Are Phygital Events?</h2>
      <p>Phygital events combine in-person experiences with digital technologies to create immersive, interactive environments. From AR-enhanced product launches to hybrid conferences with global reach, these events leverage technology to amplify engagement and extend impact beyond physical boundaries.</p>
      
      <h2>Key Benefits</h2>
      <ul>
        <li><strong>Extended Reach:</strong> Connect with global audiences without geographical limitations</li>
        <li><strong>Data-Driven Insights:</strong> Track engagement metrics and gather valuable analytics in real-time</li>
        <li><strong>Enhanced Engagement:</strong> Create interactive experiences that captivate both in-person and virtual attendees</li>
        <li><strong>Sustainable Impact:</strong> Reduce carbon footprint while maximizing audience reach</li>
      </ul>
      
      <h2>Implementation Strategies</h2>
      <p>Successfully executing phygital events requires careful planning and the right technology stack. Consider incorporating live streaming, interactive Q&A platforms, AR/VR experiences, and social media integration to create a cohesive experience across all touchpoints.</p>
      
      <p>At Remarkable Entertainments, we've pioneered phygital event solutions for leading brands, helping them navigate this new frontier of audience engagement.</p>
    `,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=600&fit=crop",
    author: "Sarah Johnson",
    date: "2024-03-15",
    category: "Technology",
    readTime: "5 min read",
    tags: ["Phygital", "Events", "Technology", "Innovation"]
  },
  {
    id: "mice-industry-trends-2024",
    title: "MICE Industry Trends to Watch in 2024",
    excerpt: "Explore the latest trends shaping the meetings, incentives, conferences, and exhibitions industry this year.",
    content: `
      <p>The MICE industry is experiencing a renaissance, driven by technological innovation and changing attendee expectations. Here are the key trends defining 2024.</p>
      
      <h2>1. Sustainability First</h2>
      <p>Event organizers are prioritizing eco-friendly practices, from zero-waste catering to carbon-neutral venues. Attendees increasingly expect events to demonstrate environmental responsibility.</p>
      
      <h2>2. Hybrid is Here to Stay</h2>
      <p>The pandemic accelerated hybrid event adoption, and it's now a permanent fixture. Organizations recognize the value of offering flexible attendance options that cater to diverse audience preferences.</p>
      
      <h2>3. Personalization at Scale</h2>
      <p>AI and data analytics enable unprecedented personalization, from customized agendas to targeted networking recommendations. Attendees expect experiences tailored to their interests and goals.</p>
      
      <h2>4. Wellness Integration</h2>
      <p>Mental and physical wellness are becoming integral to event design, with dedicated wellness zones, mindfulness sessions, and health-conscious F&B options.</p>
      
      <h2>5. Experiential Learning</h2>
      <p>Passive presentations are giving way to interactive workshops, hands-on demonstrations, and immersive learning experiences that drive deeper engagement and knowledge retention.</p>
    `,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&h=600&fit=crop",
    author: "Michael Chen",
    date: "2024-02-28",
    category: "Industry Insights",
    readTime: "7 min read",
    tags: ["MICE", "Trends", "Industry", "2024"]
  },
  {
    id: "memorable-brand-activations",
    title: "Creating Memorable Brand Activations: A Complete Guide",
    excerpt: "Learn the essential elements of successful brand activations that leave lasting impressions on your target audience.",
    content: `
      <p>Brand activations are powerful marketing tools that bring brands to life through immersive, engaging experiences. Here's how to create activations that resonate.</p>
      
      <h2>Understanding Your Audience</h2>
      <p>Successful activations begin with deep audience insights. Research demographics, psychographics, and behavioral patterns to design experiences that truly connect.</p>
      
      <h2>Key Elements of Success</h2>
      <ul>
        <li><strong>Authenticity:</strong> Ensure the activation aligns with your brand values and messaging</li>
        <li><strong>Interactivity:</strong> Create opportunities for hands-on engagement and participation</li>
        <li><strong>Shareability:</strong> Design Instagram-worthy moments that amplify reach through social sharing</li>
        <li><strong>Measurability:</strong> Implement tracking mechanisms to quantify impact and ROI</li>
      </ul>
      
      <h2>Case Study: Tech Product Launch</h2>
      <p>For a recent tech product launch, we created an interactive 3D holographic experience that allowed attendees to explore product features in an immersive environment. The activation generated 10,000+ social media impressions and a 300% increase in product awareness.</p>
      
      <h2>Best Practices</h2>
      <p>Start planning early, secure the right location, train staff thoroughly, and have contingency plans. Most importantly, focus on creating genuine value for participants rather than just promotional messaging.</p>
    `,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=600&fit=crop",
    author: "Emily Rodriguez",
    date: "2024-01-20",
    category: "Strategy",
    readTime: "6 min read",
    tags: ["Brand Activation", "Marketing", "Strategy", "Engagement"]
  },
  {
    id: "corporate-event-planning-checklist",
    title: "The Ultimate Corporate Event Planning Checklist",
    excerpt: "A comprehensive guide to planning flawless corporate events from inception to execution.",
    content: `
      <p>Planning a corporate event can be overwhelming without proper organization. This checklist ensures nothing falls through the cracks.</p>
      
      <h2>6-12 Months Before</h2>
      <ul>
        <li>Define event objectives and KPIs</li>
        <li>Establish budget and secure approvals</li>
        <li>Select and book venue</li>
        <li>Identify key speakers and entertainment</li>
        <li>Create project timeline and assign responsibilities</li>
      </ul>
      
      <h2>3-6 Months Before</h2>
      <ul>
        <li>Finalize event agenda and programming</li>
        <li>Launch registration and ticketing</li>
        <li>Secure vendors (catering, AV, decor)</li>
        <li>Develop marketing and communication strategy</li>
        <li>Arrange accommodations for out-of-town guests</li>
      </ul>
      
      <h2>1-3 Months Before</h2>
      <ul>
        <li>Confirm all vendor contracts and deliverables</li>
        <li>Conduct site visits and walkthroughs</li>
        <li>Prepare attendee materials and swag</li>
        <li>Create detailed run-of-show document</li>
        <li>Finalize AV and technical requirements</li>
      </ul>
      
      <h2>Week of Event</h2>
      <ul>
        <li>Conduct final vendor confirmations</li>
        <li>Brief all staff and volunteers</li>
        <li>Set up registration systems</li>
        <li>Perform technical rehearsals</li>
        <li>Prepare emergency response protocols</li>
      </ul>
      
      <h2>Post-Event</h2>
      <ul>
        <li>Send thank-you communications</li>
        <li>Conduct debrief with team and stakeholders</li>
        <li>Analyze metrics and prepare success report</li>
        <li>Process vendor payments and close contracts</li>
        <li>Document lessons learned for future events</li>
      </ul>
    `,
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&h=600&fit=crop",
    author: "David Park",
    date: "2024-03-01",
    category: "Planning",
    readTime: "8 min read",
    tags: ["Planning", "Corporate Events", "Checklist", "Organization"]
  },
  {
    id: "virtual-event-engagement-strategies",
    title: "10 Strategies to Boost Virtual Event Engagement",
    excerpt: "Transform your virtual events from passive viewing experiences into interactive, engaging sessions that attendees love.",
    content: `
      <p>Virtual events present unique engagement challenges. Here are proven strategies to keep your audience actively participating.</p>
      
      <h2>1. Interactive Polls and Q&A</h2>
      <p>Use real-time polling and Q&A features to encourage participation. Display results immediately to create a sense of collective experience.</p>
      
      <h2>2. Breakout Sessions</h2>
      <p>Facilitate smaller group discussions where attendees can network and engage more personally with content and peers.</p>
      
      <h2>3. Gamification</h2>
      <p>Implement point systems, leaderboards, and challenges to create friendly competition and reward active participation.</p>
      
      <h2>4. Virtual Networking Lounges</h2>
      <p>Create dedicated spaces for informal networking, mimicking the hallway conversations of physical events.</p>
      
      <h2>5. Live Entertainment</h2>
      <p>Break up content with live performances, virtual magic shows, or interactive activities to maintain energy and attention.</p>
      
      <h2>6. Multi-Format Content</h2>
      <p>Vary presentation styles between keynotes, panels, workshops, and demonstrations to maintain interest.</p>
      
      <h2>7. Mobile-First Experience</h2>
      <p>Ensure your platform works seamlessly on mobile devices, where many attendees will tune in from.</p>
      
      <h2>8. Social Media Integration</h2>
      <p>Create event-specific hashtags and encourage social sharing to extend reach and create FOMO.</p>
      
      <h2>9. On-Demand Content</h2>
      <p>Provide session recordings and resources for attendees to access on their own schedule.</p>
      
      <h2>10. Personalized Agendas</h2>
      <p>Allow attendees to customize their experience by selecting sessions aligned with their interests and goals.</p>
    `,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=600&fit=crop",
    author: "Lisa Thompson",
    date: "2024-02-15",
    category: "Virtual Events",
    readTime: "7 min read",
    tags: ["Virtual Events", "Engagement", "Strategy", "Technology"]
  },
  {
    id: "roi-event-marketing",
    title: "Measuring ROI in Event Marketing: Metrics That Matter",
    excerpt: "Learn how to quantify the success of your events with meaningful metrics and demonstrate clear return on investment.",
    content: `
      <p>Measuring event ROI goes beyond counting attendees. Here's how to track metrics that truly demonstrate value.</p>
      
      <h2>Pre-Event Metrics</h2>
      <ul>
        <li><strong>Registration Rate:</strong> Track conversion from awareness to registration</li>
        <li><strong>Marketing Reach:</strong> Monitor campaign impressions and engagement</li>
        <li><strong>Early Bird Conversion:</strong> Measure urgency and demand</li>
      </ul>
      
      <h2>During-Event Metrics</h2>
      <ul>
        <li><strong>Attendance Rate:</strong> Compare registrations to actual attendance</li>
        <li><strong>Session Engagement:</strong> Track participation in polls, Q&A, and activities</li>
        <li><strong>Social Media Reach:</strong> Monitor hashtag usage and social amplification</li>
        <li><strong>Lead Generation:</strong> Count qualified leads and business cards collected</li>
      </ul>
      
      <h2>Post-Event Metrics</h2>
      <ul>
        <li><strong>Net Promoter Score (NPS):</strong> Gauge attendee satisfaction and likelihood to recommend</li>
        <li><strong>Content Engagement:</strong> Track downloads, video views, and resource access</li>
        <li><strong>Lead Conversion:</strong> Monitor how many leads convert to customers</li>
        <li><strong>Revenue Impact:</strong> Calculate direct and attributed sales</li>
      </ul>
      
      <h2>Calculating ROI</h2>
      <p>ROI = (Event Revenue - Event Costs) / Event Costs × 100</p>
      <p>Include both direct revenue (ticket sales, sponsorships) and attributed revenue (sales influenced by the event). Factor in all costs including venue, marketing, staff, and technology.</p>
      
      <h2>Beyond the Numbers</h2>
      <p>While quantitative metrics are crucial, don't overlook qualitative value: brand awareness, relationship building, thought leadership, and employee engagement all contribute to long-term success.</p>
    `,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    author: "James Wilson",
    date: "2024-01-25",
    category: "Analytics",
    readTime: "6 min read",
    tags: ["ROI", "Analytics", "Metrics", "Event Marketing"]
  }
];

export const categories = ["All", "Technology", "Industry Insights", "Strategy", "Planning", "Virtual Events", "Analytics"];

export function getBlogById(id: string): Blog | undefined {
  return blogs.find(blog => blog.id === id);
}

export function getBlogsByCategory(category: string): Blog[] {
  if (category === "All") return blogs;
  return blogs.filter(blog => blog.category === category);
}

export function searchBlogs(query: string): Blog[] {
  const lowerQuery = query.toLowerCase();
  return blogs.filter(blog => 
    blog.title.toLowerCase().includes(lowerQuery) ||
    blog.excerpt.toLowerCase().includes(lowerQuery) ||
    blog.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
