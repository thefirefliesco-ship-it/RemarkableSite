import { motion } from "framer-motion";
import { useRoute, useLocation } from "wouter";
import { Calendar, Clock, User, ArrowLeft, Tag } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { getBlogById } from "@/lib/blogs";

export default function BlogDetailPage() {
  const [, params] = useRoute("/blog/:id");
  const [, setLocation] = useLocation();
  const blog = params?.id ? getBlogById(params.id) : null;

  if (!blog) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gradient mb-4">Blog Not Found</h1>
          <button
            onClick={() => setLocation("/blogs")}
            className="btn-gradient"
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <article className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Back Button */}
          <motion.button
            onClick={() => setLocation("/blogs")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-8 transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -5 }}
            data-testid="button-back-blogs"
          >
            <ArrowLeft size={20} strokeWidth={1.5} />
            Back to Blogs
          </motion.button>

          {/* Hero Image */}
          <motion.div
            className="rounded-3xl overflow-hidden mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-96 object-cover"
              data-testid="blog-hero-image"
            />
          </motion.div>

          {/* Category Badge */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-700 text-white">
              {blog.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6 text-gradient leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            data-testid="blog-title"
          >
            {blog.title}
          </motion.h1>

          {/* Meta Information */}
          <motion.div
            className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2">
              <User size={20} strokeWidth={1.5} />
              <span className="font-medium">{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={20} strokeWidth={1.5} />
              <span>{new Date(blog.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={20} strokeWidth={1.5} />
              <span>{blog.readTime}</span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="prose prose-lg max-w-none mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
            data-testid="blog-content"
            style={{
              color: '#000',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
            }}
          />

          {/* Tags */}
          <motion.div
            className="flex flex-wrap items-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Tag size={20} className="text-gray-600" strokeWidth={1.5} />
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm"
                data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            className="card-glass rounded-3xl p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-3xl font-bold text-gradient mb-4">
              Ready to Create Something Remarkable?
            </h3>
            <p className="text-lg text-black font-medium mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your event vision to life with innovative solutions and flawless execution.
            </p>
            <button
              onClick={() => setLocation("/#contact")}
              className="btn-gradient text-lg"
              data-testid="button-contact-us"
            >
              Get In Touch
            </button>
          </motion.div>
        </div>
      </article>

      <Footer />

      <style>{`
        .prose h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, #597cff, #4700c2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .prose p {
          margin-bottom: 1.5rem;
          line-height: 1.8;
          color: #000;
        }

        .prose ul {
          margin-left: 2rem;
          margin-bottom: 1.5rem;
        }

        .prose li {
          margin-bottom: 0.75rem;
          color: #000;
        }

        .prose strong {
          font-weight: 600;
          color: #000;
        }
      `}</style>
    </div>
  );
}
