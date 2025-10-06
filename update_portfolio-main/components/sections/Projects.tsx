import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Sample projects data - replace with your actual data
const PROJECTS = [
  {
    title: "E-Commerce App",
    subtitle: "Full-featured shopping application",
    tech: ["Flutter", "Firebase", "Stripe"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    title: "Fitness Tracker",
    subtitle: "Track workouts and nutrition",
    tech: ["Flutter", "SQLite", "Provider"],
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    title: "Social Media App",
    subtitle: "Connect with friends and family",
    tech: ["Flutter", "Firebase", "GetX"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    liveUrl: "#",
    sourceUrl: "#"
  }
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentProject = PROJECTS[currentIndex];

  return (
    <section id="projects" className="relative w-full min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explore my latest work and creative solutions
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Card */}
          <div className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl p-1 shadow-2xl">
            <div className="bg-slate-900 rounded-3xl overflow-hidden">
              {/* Image Section */}
              <div className="relative h-80 md:h-96 overflow-hidden">
                <img
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Content Section */}
              <div className="p-8 md:p-10">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {currentProject.title}
                    </h3>
                    <p className="text-slate-400 text-lg">
                      {currentProject.subtitle}
                    </p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {currentProject.liveUrl && currentProject.liveUrl !== '#' && (
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-500 hover:bg-purple-600 p-3 rounded-full transition-all duration-300 hover:scale-110"
                        aria-label="View live project"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </a>
                    )}
                    {currentProject.sourceUrl && (
                      <a
                        href={currentProject.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-700 hover:bg-slate-600 p-3 rounded-full transition-all duration-300 hover:scale-110"
                        aria-label="View source code"
                      >
                        <Github className="w-5 h-5 text-white" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {currentProject.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2">
                  {PROJECTS.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`transition-all duration-300 rounded-full ${
                        index === currentIndex
                          ? 'w-12 h-3 bg-gradient-to-r from-purple-500 to-pink-500'
                          : 'w-3 h-3 bg-slate-600 hover:bg-slate-500'
                      }`}
                      aria-label={`Go to project ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Project Counter */}
          <div className="text-center mt-6">
            <span className="text-slate-500 text-sm font-medium">
              {currentIndex + 1} / {PROJECTS.length}
            </span>
          </div>
        </div>

        {/* View All Projects Button */}
        <div className="flex justify-center mt-12">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
            <span className="relative z-10">View All Projects</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;