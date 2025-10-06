import React from 'react';

// FIX: Changed props to be a defined interface and used React.FC for consistency and to fix the type error.
interface SectionWrapperProps {
    id: string;
    title: string;
    children: React.ReactNode;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, title, children }) => (
    <section id={id} className="py-24 scroll-mt-24" aria-label={title}>
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-white relative inline-block">
                {title}
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-pink-500 to-blue-500"></span>
            </h2>
        </div>
        <div>
            {children}
        </div>
    </section>
);

export default SectionWrapper;
