import React from 'react';
import { motion } from 'framer-motion';
import { SOCIAL_LINKS } from '../constants';

const LeftSidebar: React.FC = () => {
  return (
    <motion.div
      className="hidden lg:flex fixed left-0 top-0 h-full items-center z-40"
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      <div className="flex flex-col items-center gap-6 pl-6 pr-8">
        <span className="text-slate-400 text-sm [writing-mode:vertical-rl] tracking-widest">
          Follow Me
        </span>
        <div className="h-16 w-px bg-slate-600 my-4"></div>
        {SOCIAL_LINKS.map(({ icon: Icon, href }, index) => (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-pink-400 hover:scale-110 transition-all duration-300"
            aria-label={href}
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export default LeftSidebar;