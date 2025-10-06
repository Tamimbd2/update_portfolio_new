import React from 'react';
import { EXPERIENCE } from '../../constants';
import SectionWrapper from '../ui/SectionWrapper';
import { ArrowUpRight } from 'lucide-react';

const ExperienceCard: React.FC<(typeof EXPERIENCE)[0]> = ({ date, role, company, description }) => (
  <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
    <div className="absolute -inset-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
    <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2" aria-label={date}>{date}</header>
    <div className="z-10 sm:col-span-6">
      <h3 className="font-medium leading-snug text-slate-200">
        <div className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-purple-300 focus-visible:text-purple-300 group/link text-base">
          <span className="inline-block">
            {role} · {company}
          </span>
        </div>
      </h3>
      <p className="mt-2 text-sm leading-normal">{description}</p>
    </div>
  </div>
);

const Experience: React.FC = () => {
  return (
    <SectionWrapper id="experience" title="Experience">
      <ol className="group/list">
        {EXPERIENCE.map((job, index) => (
          <li key={index} className="mb-12">
            <ExperienceCard {...job} />
          </li>
        ))}
        {/* AdamCLS.com app experience */}
        <li className="mb-12">
          <ExperienceCard
            date="2025"
            role="Flutter App Developer"
            company="AdamCLS.com"
            description="Developed the AdamCLS.com mobile app using Flutter, delivering a seamless cross-platform experience for users and integrating advanced features for client requirements."
          />
        </li>
        {/* Zensoft Lab internship experience */}
        <li className="mb-12">
          <ExperienceCard
            date="2025"
            role="Flutter Developer Intern"
            company="Zensoft Lab"
            description="Currently working as a Flutter Developer Intern at Zensoft Lab, gaining hands-on experience in mobile app development and collaborating with a talented team."
          />
        </li>
      </ol>
    </SectionWrapper>
  );
};

export default Experience;