import { motion } from "framer-motion";
import { useState } from "react";
import { useLocation } from "wouter";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Input } from "@/components/ui/input";
import { blogs, categories, getBlogsByCategory, searchBlogs } from "@/lib/blogs";

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const filteredBlogs = searchQuery
    ? searchBlogs(searchQuery)
    : getBlogsByCategory(selectedCategory);

  const sortedBlogs = [...filteredBlogs].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient" data-testid="blogs-page-title">
              Insights & Resources
            </h1>
            <p className="text-xl text-black max-w-3xl mx-auto font-medium">
              Explore our latest thinking on event innovation, industry trends, and best practices
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} strokeWidth={1.5} />
                <Input
                  type="text"
                  placeholder="Search blogs..."
                  className="pl-12 py-6 bg-white/50 border-gray-300 text-black placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-blogs"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setSearchQuery("");
                  }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg'
                      : 'bg-white/50 text-black hover:bg-white border border-gray-200'
                  }`}
                  data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.p
            className="text-gray-600 font-medium mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Showing {sortedBlogs.length} {sortedBlogs.length === 1 ? 'article' : 'articles'}
          </motion.p>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                className="card-glass rounded-3xl overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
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
          </div>

          {/* No Results */}
          {sortedBlogs.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-xl text-gray-600 font-medium">
                No blogs found. Try adjusting your search or filter.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
