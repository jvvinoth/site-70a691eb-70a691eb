import React from 'react';
import { Calendar } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const CTA: React.FC = () => {
  const { cta } = siteContent;

  const handleBookConsultation = () => {
    window.location.href = `mailto:${siteContent.footer.email}?subject=Consultation Request`;
  };

  return (
    <section id="cta" className="py-20 md:py-28 bg-gradient-to-br from-primary-dark to-primary">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          {cta.heading}
        </h2>
        <p className="text-xl text-blue-50 mb-10 leading-relaxed">
          {cta.description}
        </p>
        <button 
          onClick={handleBookConsultation}
          className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl"
        >
          <Calendar className="w-6 h-6" />
          {cta.buttonText}
        </button>
      </div>
    </section>
  );
};
