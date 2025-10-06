import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS, WHATSAPP_LINK } from '../constants';
import { Menu, MessageCircle } from 'lucide-react';
import Button from './ui/Button';
import MobileMenu from './MobileMenu';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_LINKS.map(link => document.getElementById(link.href.substring(1)));
      const scrollY = window.scrollY;
      let currentSectionId = '#home';

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          // 100px offset for the header
          if (section.offsetTop - 100 <= scrollY) {
            currentSectionId = `#${section.id}`;
            break;
          }
        }
      }
      setActiveLink(currentSectionId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#0A101E]/80 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 lg:px-16 py-5">
          <a href="#home" className="text-2xl font-bold tracking-wider text-white">
            TamimDev<span className="text-pink-400">.</span>
          </a>
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`transition-colors duration-300 text-sm font-medium ${
                  activeLink === link.href ? 'text-pink-400' : 'text-slate-300 hover:text-pink-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button as="a" href={WHATSAPP_LINK} target="_blank" icon={<MessageCircle size={16} />} className="px-4 py-2 text-sm">
                WhatsApp
            </Button>
          </div>
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(true)} className="text-slate-300 hover:text-pink-400">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} activeLink={activeLink} />
    </>
  );
};

export default Header;