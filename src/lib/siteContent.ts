export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface SiteContent {
  businessName: string;
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaText: string;
    imageUrl: string;
    imageAlt: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: Service[];
  };
  about: {
    heading: string;
    subheading: string;
    story: string[];
    highlights: {
      label: string;
      value: string;
    }[];
    imageUrl: string;
    imageAlt: string;
  };
  process: {
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  testimonials: {
    heading: string;
    subheading: string;
    items: Testimonial[];
  };
  cta: {
    heading: string;
    description: string;
    buttonText: string;
  };
  footer: {
    tagline: string;
    email: string;
    phone: string;
  };
}

export const siteContent: SiteContent = {
  businessName: "My Business",
  
  hero: {
    title: "Strategic Expertise for Your Business Success",
    subtitle: "Professional consulting and advisory services tailored to your unique needs",
    description: "With decades of combined experience, we help businesses navigate complex challenges, optimize operations, and achieve sustainable growth through proven strategies and actionable insights.",
    ctaText: "Book a Consultation",
    imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80",
    imageAlt: "Professional business consulting office environment"
  },

  services: {
    heading: "Our Services",
    subheading: "Comprehensive solutions designed to drive measurable results",
    items: [
      {
        icon: "TrendingUp",
        title: "Business Strategy",
        description: "Develop clear roadmaps for growth with market analysis, competitive positioning, and strategic planning that aligns with your long-term vision."
      },
      {
        icon: "Users",
        title: "Organizational Development",
        description: "Build high-performing teams through leadership coaching, change management, and organizational restructuring that maximizes talent potential."
      },
      {
        icon: "BarChart3",
        title: "Financial Advisory",
        description: "Optimize financial performance with budgeting, forecasting, and capital allocation strategies that improve profitability and cash flow."
      },
      {
        icon: "Target",
        title: "Operations Excellence",
        description: "Streamline processes and eliminate inefficiencies through lean methodologies, workflow optimization, and performance measurement systems."
      },
      {
        icon: "Lightbulb",
        title: "Digital Transformation",
        description: "Navigate technology adoption with digital strategy, system integration, and process automation that modernizes your operations."
      },
      {
        icon: "Shield",
        title: "Risk Management",
        description: "Identify and mitigate business risks through comprehensive assessments, compliance frameworks, and crisis preparedness planning."
      }
    ]
  },

  about: {
    heading: "About Our Practice",
    subheading: "Trusted advisors with a proven track record",
    story: [
      "We bring together deep industry expertise and practical business acumen to deliver solutions that work in the real world. Our approach combines rigorous analysis with hands-on implementation support, ensuring strategies translate into tangible results.",
      "Our team has successfully guided organizations through transformational change, from startups scaling operations to established enterprises navigating market disruption. We take pride in building lasting partnerships with our clients, serving as trusted advisors throughout their growth journey."
    ],
    highlights: [
      {
        label: "Years Experience",
        value: "15+"
      },
      {
        label: "Clients Served",
        value: "200+"
      },
      {
        label: "Success Rate",
        value: "95%"
      },
      {
        label: "Industries",
        value: "12+"
      }
    ],
    imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80",
    imageAlt: "Professional business advisory team in consultation"
  },

  process: {
    heading: "How We Work",
    subheading: "A proven methodology that delivers results",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        description: "We begin with in-depth stakeholder interviews, data analysis, and diagnostic reviews to fully understand your challenges, opportunities, and organizational dynamics."
      },
      {
        number: "02",
        title: "Strategy & Planning",
        description: "Based on our findings, we develop customized recommendations with clear priorities, timelines, and success metrics. You'll receive a comprehensive roadmap aligned with your goals."
      },
      {
        number: "03",
        title: "Implementation & Support",
        description: "We work alongside your team to execute the strategy, providing hands-on guidance, tools, and frameworks. Our support ensures sustainable change that outlasts the engagement."
      },
      {
        number: "04",
        title: "Review & Optimization",
        description: "We measure outcomes against objectives, identify lessons learned, and refine approaches. Continuous improvement ensures you maintain momentum and adapt to evolving conditions."
      }
    ]
  },

  testimonials: {
    heading: "Client Success Stories",
    subheading: "What our clients say about working with us",
    items: [
      {
        quote: "Their strategic guidance was instrumental in our successful market expansion. The team's expertise and hands-on approach helped us navigate complexities we couldn't have managed alone.",
        author: "Sarah Chen",
        role: "CEO",
        company: "TechVenture Inc."
      },
      {
        quote: "Working with this firm transformed our operations. They didn't just provide recommendations—they partnered with us through implementation, resulting in a 40% improvement in efficiency.",
        author: "Michael Rodriguez",
        role: "COO",
        company: "Greenfield Manufacturing"
      },
      {
        quote: "The financial restructuring plan they developed saved our company during a critical period. Their deep expertise and pragmatic approach made all the difference.",
        author: "Jennifer Park",
        role: "CFO",
        company: "Heritage Retail Group"
      }
    ]
  },

  cta: {
    heading: "Ready to Transform Your Business?",
    description: "Schedule a complimentary consultation to discuss your challenges and explore how we can help you achieve your objectives.",
    buttonText: "Book Your Consultation"
  },

  footer: {
    tagline: "Strategic expertise for sustainable success",
    email: "hello@mybusiness.com",
    phone: "(555) 123-4567"
  }
};
