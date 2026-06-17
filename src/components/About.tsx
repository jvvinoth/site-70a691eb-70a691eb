import React from 'react';
import { siteContent } from '../lib/siteContent';

export const About: React.FC = () => {
  const { about } = siteContent;

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {about.heading}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {about.subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={about.imageUrl}
              alt={about.imageAlt}
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>

          <div>
            {about.story.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-700 leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {about.highlights.map((highlight, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {highlight.value}
              </div>
              <div className="text-gray-600 font-medium">
                {highlight.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
