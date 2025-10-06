import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, WHATSAPP_LINK } from '../constants';
import { X, MessageCircle } from 'lucide-react';
import Button from './ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  activeLink: string;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen, activeLink }) => {
  const menuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: '0%' },
  };
  
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    // Cleanup function to ensure scroll is re-enabled when component unmounts
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen]);
  
  return (
     <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
          className="lg:hidden fixed top-0 right-0 w-3/4 max-w-sm h-full bg-[#0A101E]/80 backdrop-blur-lg z-50 shadow-2xl shadow-black"
        >
          <div className="flex justify-end p-6">
             <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-pink-400">
                <X size={32} />
             </button>
          </div>
          <nav className="flex flex-col items-center justify-center h-full -mt-16">
            <ul className="flex flex-col items-center gap-8 text-xl">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`transition-colors duration-300 ${
                      activeLink === link.href ? 'text-pink-400' : 'text-slate-300 hover:text-pink-400'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-12">
               <Button as="a" href={WHATSAPP_LINK} target="_blank" icon={<MessageCircle size={18} />} className="px-5 py-2.5">
                  WhatsApp
               </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu;
