import React from 'react';
import { TrendingUp, Users, BarChart3, Target, Lightbulb, Shield, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Users,
  BarChart3,
  Target,
  Lightbulb,
  Shield
};

export const Services: React.FC = () => {
  const { services } = siteContent;

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {services.heading}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {services.subheading}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.items.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-light transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
