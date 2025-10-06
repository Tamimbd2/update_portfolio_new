import React from 'react';
import { NAV_LINKS, SOCIAL_LINKS, CV_URL } from '../constants';
import { Download } from 'lucide-react';

const LeftPanel: React.FC = () => {
  return (
    <div>
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <a href="/">Mahabub Tamim</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Passionate Flutter Developer
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          I build pixel-perfect, engaging, and accessible digital experiences for the mobile world.
        </p>
      </div>
      <nav className="nav hidden lg:block" aria-label="In-page jump links">
        <ul className="mt-16 w-max">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a className="group flex items-center py-3" href={link.href}>
                <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200"></span>
                <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-1 mt-8">
        <div className="flex items-center" aria-label="Social media">
            {SOCIAL_LINKS.map(({ icon: Icon, href }, index) => (
            <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="mr-5 text-slate-400 hover:text-slate-200 transition">
                <Icon className="h-6 w-6" />
            </a>
            ))}
        </div>
        <a 
          href={CV_URL} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="group mt-6 inline-flex items-center justify-center rounded-md bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-700 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          <Download className="mr-2 h-4 w-4 shrink-0" />
          Download CV
        </a>
      </div>
    </div>
  );
};

export default LeftPanel;