import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION, IconComponent } from '../../constants';
import SectionWrapper from '../ui/SectionWrapper';

interface EducationCardProps {
  icon: IconComponent;
  title: string;
  institution: string;
  description: string;
}

const cardVariants = {
  initial: { rotateY: 0, scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" },
  hover: {
    rotateY: 12,
    scale: 1.04,
    boxShadow: "0 8px 32px rgba(139,92,246,0.25)",
    transition: { type: "spring", stiffness: 180, damping: 18 }
  }
};

const EducationCard: React.FC<EducationCardProps> = ({ icon: Icon, title, institution, description }) => {
  return (
    <motion.div
      className="relative h-full w-full rounded-2xl bg-gradient-to-br from-purple-900/60 to-blue-900/40 border border-purple-700/30 p-6 sm:p-8 text-left shadow-xl overflow-hidden flex flex-col justify-center"
      initial="initial"
      whileHover="hover"
      variants={cardVariants}
    >
      {/* Decorative background */}
      <motion.div
        className="absolute -top-10 -right-10 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-500/20 blur-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />
      {/* Icon */}
      <div className="bg-gradient-to-br from-purple-700/60 to-pink-500/30 p-3 sm:p-4 rounded-lg text-pink-300 mb-4 shadow-lg flex items-center justify-center">
        <Icon size={36} className="sm:size-[44px]" />
      </div>
      {/* Title & Institution */}
      <h3 className="text-lg sm:text-2xl font-bold text-white mb-1 tracking-wide drop-shadow">{title}</h3>
      <p className="text-base sm:text-lg text-blue-200 mb-4">{institution}</p>
      {/* Description with fade-in */}
      <motion.p
        className="text-slate-300 text-sm sm:text-base mt-2"
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {description}
      </motion.p>
    </motion.div>
  );
};

const Education: React.FC = () => {
  return (
    <SectionWrapper id="education" title="Education">
      <div className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2 auto-rows-fr">
        {EDUCATION.map((item, index) => (
          <EducationCard key={index} {...item} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Education;