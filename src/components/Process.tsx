import React from 'react';
import { siteContent } from '../lib/siteContent';

export const Process: React.FC = () => {
  const { process } = siteContent;

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {process.heading}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {process.subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {process.steps.map((step, index) => (
            <div 
              key={index}
              className="relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">{step.number}</span>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
