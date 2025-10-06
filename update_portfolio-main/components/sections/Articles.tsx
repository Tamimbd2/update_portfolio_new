
import React from 'react';
import { motion } from 'framer-motion';
import Section from '../ui/Section';
import { ARTICLES } from '../../constants';
import { ArrowUpRight } from 'lucide-react';

const ArticleCard: React.FC<{ title: string; tags: string[]; image: string; url: string }> = ({ title, tags, image, url }) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-purple-900/20 rounded-xl border border-purple-800/50 overflow-hidden group"
      whileHover={{ y: -8, boxShadow: "0 0 35px rgba(206, 147, 216, 0.2)" }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="overflow-hidden">
          <img src={image} alt={title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 text-left">
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map(tag => (
            <span key={tag} className="bg-purple-800/50 text-purple-200 text-xs font-medium px-2.5 py-1 rounded-full">{tag}</span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-white flex justify-between items-start">
            {title}
            <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-300" />
        </h3>
      </div>
    </motion.a>
  );
};

const Articles: React.FC = () => {
  return (
    <Section id="articles" title="My Articles" subtitle="Sharing insights and knowledge with the community.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {ARTICLES.map((article, index) => (
          <ArticleCard key={index} {...article} />
        ))}
      </div>
    </Section>
  );
};

export default Articles;
