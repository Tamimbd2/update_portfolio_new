
import React from 'react';
import Section from '../ui/Section';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../constants';
import Button from '../ui/Button';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch" subtitle="I'm open to discussing new projects and opportunities.">
      <div className="max-w-4xl mx-auto bg-purple-900/20 p-8 rounded-2xl border border-purple-800/50 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="text-left">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
                {CONTACT_INFO.map(({ icon: Icon, text }, index) => (
                    <div key={index} className="flex items-center gap-4 text-purple-200">
                        <Icon size={24} className='text-purple-400' />
                        <span>{text}</span>
                    </div>
                ))}
            </div>
            <div className="flex space-x-4 mt-8">
              {SOCIAL_LINKS.map(({ icon: Icon, href }, index) => (
                  <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="p-3 bg-purple-800/30 rounded-full text-purple-300 hover:bg-purple-700 hover:text-white hover:scale-110 transition-all duration-300">
                    <Icon size={24} />
                  </a>
              ))}
            </div>
          </div>
          <form className="space-y-6 text-left">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-purple-200 mb-2">Your Name</label>
              <input type="text" id="name" name="name" className="w-full bg-purple-900/30 border border-purple-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder-purple-400/50" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-purple-200 mb-2">Your Email</label>
              <input type="email" id="email" name="email" className="w-full bg-purple-900/30 border border-purple-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder-purple-400/50" placeholder="john.doe@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-purple-200 mb-2">Message</label>
              <textarea id="message" name="message" rows={4} className="w-full bg-purple-900/30 border border-purple-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder-purple-400/50" placeholder="Your message here..."></textarea>
            </div>
            <Button type="submit" icon={<Send size={18}/>}>Send Message</Button>
          </form>
        </div>
      </div>
    </Section>
  );
};

export default Contact;