import React from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Testimonials: React.FC = () => {
  const { testimonials } = siteContent;

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {testimonials.heading}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {testimonials.subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.items.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-primary-light transition-colors duration-300"
            >
              <Quote className="w-10 h-10 text-primary mb-6" />
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-gray-200 pt-6">
                <div className="font-bold text-gray-900 mb-1">
                  {testimonial.author}
                </div>
                <div className="text-sm text-gray-600">
                  {testimonial.role}, {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
