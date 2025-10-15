import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLocation } from "wouter";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogs } from "@/lib/blogs";
import { caseStudies } from "@/lib/case-studies";

export default function BlogsAndCaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [, setLocation] = useLocation();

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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  // Show latest 3 blogs
  const latestBlogs = blogs.slice(0, 3);

  return (
    <section id="blogs-case-studies" className="py-24 relative" ref={ref}>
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
            data-testid="blogs-title"
          >
            Insights & Case Studies
          </motion.h2>
          <motion.p
            className="text-lg text-black max-w-2xl mx-auto font-medium"
            variants={itemVariants}
            data-testid="blogs-description"
          >
            Explore our latest thinking on event innovation, industry trends, and real-world success stories
          </motion.p>
        </motion.div>

        {/* Latest Blogs */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {latestBlogs.map((blog) => (
            <motion.div
              key={blog.id}
              className="card-glass rounded-3xl overflow-hidden cursor-pointer"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              onClick={() => setLocation(`/blog/${blog.id}`)}
              data-testid={`blog-card-${blog.id}`}
            >
              <div className="relative overflow-hidden h-48">
                <motion.img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 rounded-full text-sm font-semibold bg-white/90 backdrop-blur-sm text-blue-600">
                    {blog.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} strokeWidth={1.5} />
                    <span>{new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} strokeWidth={1.5} />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gradient line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-gray-700 mb-4 line-clamp-3 font-medium">{blog.excerpt}</p>
                <motion.button
                  className="text-blue-600 hover:text-blue-700 font-bold transition-colors flex items-center"
                  whileHover={{ x: 5 }}
                >
                  Read More
                  <ArrowRight className="ml-2" size={18} strokeWidth={1.5} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Explore More Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => setLocation("/blogs")}
            className="btn-gradient text-lg inline-flex items-center gap-2"
            data-testid="button-explore-blogs"
          >
            Explore All Blogs
            <ArrowRight size={20} strokeWidth={1.5} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
