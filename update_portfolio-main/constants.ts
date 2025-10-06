import { Linkedin, Github, Youtube, Facebook, GraduationCap, Award, Mail, Phone, MapPin, LucideProps } from 'lucide-react';
import React from 'react';

// Define a reusable type for Lucide icon components for type safety.
export type IconComponent = React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
];

export const WHATSAPP_LINK = 'https://wa.me/8801744463419';
export const CV_URL = 'https://drive.google.com/uc?export=download&id=1rtU5y223DTEzCvw9HyvSwQ4srvWx1i1v';

export const SOCIAL_LINKS: { icon: IconComponent; href: string }[] = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/mahabub-alam-tamim/' },
  { icon: Github, href: 'https://github.com/Tamimbd2' },
  { icon: Youtube, href: 'https://www.youtube.com/channel/UCewp3A03hDTa3s4aCEa_pLg' },
  { icon: Facebook, href: 'https://www.facebook.com/tamimbd2' },
];

// Skill icons (local/public folder e rakhben)
export const SKILLS = {
  technical: [
    { name: 'Flutter', icon: '/icons/flutter.svg' },
    { name: 'Dart', icon: '/icons/dart.svg' },
    { name: 'Android & iOS', icon: '/icons/android.svg' },
    { name: 'State Management (BLOC, Cubit)', icon: '/icons/airplayvideo.svg' },
    { name: 'REST APIs & Dio', icon: '/icons/googledisplayandvideo360.svg' },
    { name: 'SQLite', icon: '/icons/sqlite.svg' },
    { name: 'Firebase', icon: '/icons/firebase.svg' },
    { name: 'Figma to Flutter', icon: '/icons/canva.svg' },
    { name: 'Git & GitHub', icon: '/icons/github.svg' },
  ],
  additional: [
    { name: 'Adobe Premiere Pro', icon: '/icons/airplayvideo.svg' },
    { name: 'Canva', icon: '/icons/canva.svg' },
    { name: 'Communication', icon: '/icons/airplayvideo.svg' },
    { name: 'Time Management', icon: '/icons/googledisplayandvideo360.svg' },
  ],
};

export const EXPERIENCE = [
  {
    company: 'StyleCart',
    role: 'Flutter Developer',
    date: 'Feb 2025 – Present',
    description: 'Developed and maintained a feature-rich e-commerce application using Flutter. Implemented Provider state management and integrated with Firebase for backend services.',
  },
  {
    company: 'UmbraShare',
    role: 'IoT & Flutter Developer',
    date: 'Jan 2025 – Present',
    description: 'Led the development of a Flutter application for an IoT-based smart umbrella sharing system. Integrated with custom hardware via Bluetooth and utilized Firebase for real-time data tracking.',
  },
  {
    company: 'AdamCLS.com',
    role: 'Flutter App Developer',
    date: '2025',
    description: 'Developed the AdamCLS.com mobile app using Flutter, delivering a seamless cross-platform experience for users and integrating advanced features for client requirements.',
  },
  {
    company: 'Zensoft Lab',
    role: 'Flutter Developer Intern',
    date: '2025',
    description: 'Currently working as a Flutter Developer Intern at Zensoft Lab, gaining hands-on experience in mobile app development and collaborating with a talented team.',
  },
];

export const EDUCATION: { icon: IconComponent; title: string; institution: string; description: string }[] = [
  {
    icon: GraduationCap,
    title: 'B.Sc. in Computer Science',
    institution: 'Green University of Bangladesh',
    description: 'Major: Mobile Application Development.',
  },
  {
    icon: Award,
    title: 'Ostad Flutter & Dart Certificate',
    institution: 'Professional Flutter certification',
    description: 'Completed an intensive professional certification for advanced Flutter development.',
  },
];

export const ARTICLES = [
  {
    title: 'Mastering State Management in Flutter with BLOC',
    tags: ['Flutter', 'BLOC', 'State Management'],
    image: 'https://picsum.photos/seed/article1/600/400',
    url: '#',
  },
  {
    title: 'Building performant IoT apps with Flutter',
    tags: ['Flutter', 'IoT', 'Performance'],
    image: 'https://picsum.photos/seed/article2/600/400',
    url: '#',
  },
];

export const CONTACT_INFO: { icon: IconComponent; text: string }[] = [
    { icon: Mail, text: 'itstamim.ban@gmail.com' },
    { icon: Phone, text: '01744463419' },
    { icon: MapPin, text: 'Khilkhet, Dhaka, Bangladesh' },
];

export const PROJECTS = [
  {
    title: 'Smart Umbrella Sharing System',
    description: 'A complete IoT solution with a Flutter app for renting and returning smart umbrellas, featuring real-time tracking and payment integration.',
    tech: ['Flutter', 'IoT', 'Firebase', 'BLOC'],
    image: 'https://picsum.photos/seed/project1/600/400',
    liveUrl: 'https://drive.google.com/uc?export=download&id=1rtU5y223DTEzCvw9HyvSwQ4srvWx1i1v',
    sourceUrl: 'https://github.com/Tamimbd2',
    category: 'Flutter'
  },
  {
    title: 'StyleCart E-commerce App',
    description: 'A modern e-commerce platform built with Flutter, featuring a clean UI, state management with Provider, and seamless Firebase integration.',
    tech: ['Flutter', 'Firebase', 'Provider'],
    image: 'https://picsum.photos/seed/project2/600/400',
    liveUrl: 'https://drive.google.com/uc?export=download&id=1rtU5y223DTEzCvw9HyvSwQ4srvWx1i1v',
    sourceUrl: 'https://github.com/Tamimbd2',
    category: 'Flutter'
  },
  {
    title: 'AI Trend Analyzer',
    description: 'A web application that analyzes and visualizes trending topics in AI and Machine Learning using real-time data from various sources.',
    tech: ['React', 'AI', 'Firebase'],
    image: 'https://picsum.photos/seed/project3/600/400',
    liveUrl: 'https://drive.google.com/uc?export=download&id=1rtU5y223DTEzCvw9HyvSwQ4srvWx1i1v',
    sourceUrl: 'https://github.com/Tamimbd2',
    category: 'AI'
  },
  {
    title: 'IoT Home Automation',
    description: 'Control your home devices from anywhere with this intuitive Flutter app connected to IoT hardware, featuring custom routines and schedules.',
    tech: ['Flutter', 'IoT'],
    image: 'https://picsum.photos/seed/project4/600/400',
    liveUrl: 'https://drive.google.com/uc?export=download&id=1rtU5y223DTEzCvw9HyvSwQ4srvWx1i1v',
    sourceUrl: 'https://github.com/Tamimbd2',
    category: 'IoT'
  }
];