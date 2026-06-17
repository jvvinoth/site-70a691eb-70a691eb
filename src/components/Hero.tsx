import React from 'react';
import { siteContent } from '../lib/siteContent';

export const Hero: React.FC = () => {
  const { hero } = siteContent;

  const scrollToCTA = () => {
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-dark via-primary to-primary-light">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80')] bg-cover bg-center opacity-10"></div>
      
      <div className="relative max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-6 text-blue-100 font-medium">
              {hero.subtitle}
            </p>
            <p className="text-lg mb-8 text-blue-50 leading-relaxed">
              {hero.description}
            </p>
            <button 
              onClick={scrollToCTA}
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              {hero.ctaText}
            </button>
          </div>

          <div className="hidden md:block">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={hero.imageUrl}
                alt={hero.imageAlt}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
