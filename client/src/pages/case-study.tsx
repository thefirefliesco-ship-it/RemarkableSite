import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Clock, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { getCaseStudyById } from "@/lib/case-studies";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import GeometricShapes from "@/components/geometric-shapes";

export default function CaseStudy() {
  const [, params] = useRoute("/case-study/:id");
  const caseStudy = getCaseStudyById(params?.id || "");

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <GeometricShapes />
        <Header />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <p className="text-gray-400 mb-8">The case study you're looking for doesn't exist.</p>
          <Link href="/">
            <Button className="bg-purple-600 hover:bg-purple-500">
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <GeometricShapes />
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">
              <Button
                variant="ghost"
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-400/10"
                data-testid="button-back"
              >
                <ArrowLeft className="mr-2" size={16} />
                Back to Home
              </Button>
            </Link>
          </motion.div>

          {/* Hero Section */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden mb-8">
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-96 object-cover"
                data-testid="case-study-hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <span className="inline-block bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {caseStudy.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold mb-4" data-testid="case-study-title">
                  {caseStudy.title}
                </h1>
              </div>
            </div>

            {/* Project Details */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <motion.div
                className="card-glass p-6 rounded-xl text-center"
                whileHover={{ scale: 1.02 }}
                data-testid="project-detail-client"
              >
                <User className="text-purple-400 mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-1">Client</h3>
                <p className="text-gray-400">{caseStudy.client}</p>
              </motion.div>
              <motion.div
                className="card-glass p-6 rounded-xl text-center"
                whileHover={{ scale: 1.02 }}
                data-testid="project-detail-duration"
              >
                <Clock className="text-blue-400 mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-1">Duration</h3>
                <p className="text-gray-400">{caseStudy.duration}</p>
              </motion.div>
              <motion.div
                className="card-glass p-6 rounded-xl text-center"
                whileHover={{ scale: 1.02 }}
                data-testid="project-detail-category"
              >
                <Calendar className="text-purple-400 mx-auto mb-3" size={32} />
                <h3 className="font-semibold mb-1">Category</h3>
                <p className="text-gray-400">{caseStudy.category}</p>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Overview */}
              <motion.section
                className="mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold mb-6 text-gradient" data-testid="section-overview">
                  Project Overview
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  {caseStudy.fullDescription}
                </p>
              </motion.section>

              {/* Challenges */}
              <motion.section
                className="mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h2 className="text-3xl font-bold mb-6 flex items-center" data-testid="section-challenges">
                  <AlertCircle className="text-red-400 mr-3" size={32} />
                  Challenges
                </h2>
                <div className="space-y-4">
                  {caseStudy.challenges.map((challenge, index) => (
                    <motion.div
                      key={index}
                      className="card-glass p-4 rounded-lg border-l-4 border-red-400"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                      data-testid={`challenge-${index}`}
                    >
                      <p className="text-gray-300">{challenge}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Solutions */}
              <motion.section
                className="mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6 flex items-center" data-testid="section-solutions">
                  <Lightbulb className="text-yellow-400 mr-3" size={32} />
                  Solutions
                </h2>
                <div className="space-y-4">
                  {caseStudy.solutions.map((solution, index) => (
                    <motion.div
                      key={index}
                      className="card-glass p-4 rounded-lg border-l-4 border-yellow-400"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                      data-testid={`solution-${index}`}
                    >
                      <p className="text-gray-300">{solution}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Gallery */}
              <motion.section
                className="mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h2 className="text-3xl font-bold mb-6 text-gradient" data-testid="section-gallery">
                  Project Gallery
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {caseStudy.gallery.map((image, index) => (
                    <motion.div
                      key={index}
                      className="rounded-xl overflow-hidden hover-glow transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      data-testid={`gallery-image-${index}`}
                    >
                      <img
                        src={image}
                        alt={`${caseStudy.title} gallery ${index + 1}`}
                        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Results */}
              <motion.div
                className="card-glass p-8 rounded-xl sticky top-24"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <h3 className="text-2xl font-bold mb-6 flex items-center" data-testid="section-results">
                  <CheckCircle2 className="text-green-400 mr-3" size={28} />
                  Results Achieved
                </h3>
                <div className="space-y-4">
                  {caseStudy.results.map((result, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                      data-testid={`result-${index}`}
                    >
                      <CheckCircle2 className="text-green-400 mt-1 flex-shrink-0" size={16} />
                      <p className="text-gray-300">{result}</p>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-8 pt-6 border-t border-white/10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                >
                  <Link href="/#contact">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 hover-glow transition-all duration-300">
                      Start Your Project
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
