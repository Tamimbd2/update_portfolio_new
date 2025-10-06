import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" title="About">
      <p className="mb-4">
        Back in 2022, I decided to try my hand at creating custom mobile apps, and that's when I discovered my passion for Flutter. Turns out, bringing ideas to life on both Android and iOS with a single codebase was a lot of fun. My main focus these days is building accessible, user-centered products and digital experiences for a variety of clients.
      </p>
      <p>
        When I’m not at the computer, I’m usually editing videos, designing graphics with Canva, or exploring the latest tech trends.
      </p>
    </SectionWrapper>
  );
};

export default About;
