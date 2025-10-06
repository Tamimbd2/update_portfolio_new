import React from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Youtube, Github } from 'lucide-react';
import { g } from 'framer-motion/client';

const SOCIAL_LINKS = [
  {
    href: 'https://www.facebook.com/fb.tamim',
    icon: Facebook,
  },
  {
    href: 'https://www.linkedin.com/in/mahabubtamim/',
    icon: Linkedin,
  },
  {
    href: 'https://www.youtube.com/@itstamimbd',
    icon: Youtube,
  },
  {
    href: 'https://github.com/Tamimbd2',
    icon: Github,
  },

];

const Footer: React.FC = () => (
  <footer className="w-full mt-12 border-t border-slate-700/40 pt-10 pb-6 text-center bg-transparent">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-white mb-2">Let's Connect!</h2>
      <p className="text-slate-400 mb-8">Ready to bring your ideas to life</p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 mb-8">
        <div className="flex flex-col items-center">
          <Mail className="text-cyan-400 mb-2" size={32} />
          <span className="font-bold text-white">Email</span>
          <span className="text-slate-300">itstamim.ban@gmail.com</span>
        </div>
        <div className="flex flex-col items-center">
          <Phone className="text-cyan-400 mb-2" size={32} />
          <span className="font-bold text-white">Phone</span>
          <span className="text-slate-300">01744463419</span>
        </div>
        <div className="flex flex-col items-center">
          <MapPin className="text-cyan-400 mb-2" size={32} />
          <span className="font-bold text-white">Location</span>
          <span className="text-slate-300">Khilkhet, Dhaka, Bangladesh</span>
        </div>
      </div>
      <div className="flex justify-center gap-4 mb-8">
        {SOCIAL_LINKS.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-800 rounded-full p-3 text-slate-300 hover:text-pink-300 transition"
          >
            <item.icon size={24} />
          </a>
        ))}
      </div>
      <hr className="border-slate-700 mb-6" />
      <div className="text-xs text-slate-500">
        © 2025 Mahabub Alam Tamim. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
