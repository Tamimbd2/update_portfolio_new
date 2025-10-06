import React from 'react';
import { motion } from 'framer-motion';
import { Download, FolderGit2 } from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Button from '../ui/Button';
import { CV_URL } from '../../constants';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full min-h-screen mx-auto flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 pt-32 pb-20">
        {/* Text Content */}
        <motion.div 
          className="lg:w-1/2 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Hi, I am <br className="hidden lg:block"/> Mahabub Tamim
          </h1>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-blue-500">
              Flutter Developer
            </span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-slate-400 text-lg">
            I develop cross-platform mobile apps with Flutter. I transform ideas into production-ready apps delivering seamless experiences across all platforms and devices.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button as="a" href={CV_URL} target="_blank" icon={<Download size={20}/>}>
              Download CV
            </Button>
            <Button 
              as="button" 
              onClick={scrollToProjects} 
              icon={<FolderGit2 size={20}/>}
              variant="secondary"
            >
              View Projects
            </Button>
          </div>
        </motion.div>
        
        {/* Lottie Animation */}
        <motion.div 
          className="lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative p-2 rounded-3xl bg-gradient-to-br from-pink-500 to-blue-500 shadow-2xl shadow-pink-500/30">
            <div className="bg-[#0A101E] p-2 rounded-2xl w-full max-w-sm lg:max-w-md">
              <DotLottieReact
                src="https://lottie.host/506eeac5-0942-49e0-8b6b-cec0bb147424/PUHce9wJnu.lottie"
                loop
                autoplay
                className="w-full h-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;