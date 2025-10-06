import React from 'react';
import { SKILLS } from '../../constants';
import SectionWrapper from '../ui/SectionWrapper';
import { motion } from 'framer-motion';

const skillVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.07, type: 'spring', stiffness: 120 }
  }),
};

// Custom style for white filter
const iconStyle: React.CSSProperties = {
  filter: 'invert(1) brightness(2)',
};

const Skills: React.FC = () => {
  return (
    <SectionWrapper id="skills" title="Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-xl font-extrabold text-purple-300 mb-6 tracking-wide flex items-center gap-2">
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-transparent bg-clip-text">Technical Skills</span>
            <span className="animate-pulse text-purple-400">⚡</span>
          </h3>
          <ul className="flex flex-wrap gap-3" aria-label="Technical Skills">
            {SKILLS.technical.map((skill, index) => (
              <motion.li
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={skillVariants}
                className="relative"
              >
                <div className="flex items-center rounded-full bg-gradient-to-r from-purple-600/30 to-blue-600/20 px-4 py-2 text-sm font-semibold leading-5 text-purple-200 shadow-lg hover:scale-105 transition-transform duration-200 cursor-pointer">
                  {/* Skill logo */}
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name + " logo"}
                      className="w-5 h-5 mr-2 object-contain"
                      style={iconStyle}
                    />
                  ) : (
                    <span className="mr-2">🛠️</span>
                  )}
                  {skill.name}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-blue-300 mb-6 tracking-wide flex items-center gap-2">
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Additional Skills</span>
            <span className="animate-pulse text-blue-400">🚀</span>
          </h3>
          <ul className="flex flex-wrap gap-3" aria-label="Additional Skills">
            {SKILLS.additional.map((skill, index) => (
              <motion.li
                key={index}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={skillVariants}
                className="relative"
              >
                <div className="flex items-center rounded-full bg-gradient-to-r from-blue-600/30 to-purple-600/20 px-4 py-2 text-sm font-semibold leading-5 text-blue-200 shadow-lg hover:scale-105 transition-transform duration-200 cursor-pointer">
                  {/* Skill logo */}
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name + " logo"}
                      className="w-5 h-5 mr-2 object-contain"
                      style={iconStyle}
                    />
                  ) : (
                    <span className="mr-2">✨</span>
                  )}
                  {skill.name}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      {/* Removed Smart & Futuristic section */}
    </SectionWrapper>
  );
};

export default Skills;