
import React from 'react';
import AnimatedSection from './AnimatedSection';
import { CheckIcon } from './icons/CheckIcon';

const Pricing: React.FC = () => {

  const plans = [
      {
        name: 'Strategy Workshop',
        price: 'Fixed Scope',
        priceSuffix: '',
        description: 'A focused engagement to define your AI roadmap.',
        features: ['AI Opportunity Analysis', 'Use-Case Prioritization', 'Technology Stack Recommendation', 'Implementation Plan', 'ROI Projections'],
        cta: 'Book a Workshop',
        isFeatured: false,
      },
      {
        name: 'Project-Based',
        price: 'Custom Quote',
        priceSuffix: '',
        description: 'End-to-end development of a specific AI solution.',
        features: ['Everything in Workshop', 'Full Model Development', 'System Integration', 'User Training', '3 Months of Support'],
        cta: 'Get a Quote',
        isFeatured: true,
      },
      {
        name: 'Dedicated Team',
        price: 'Flexible Retainer',
        priceSuffix: '',
        description: 'An embedded team for ongoing AI innovation.',
        features: ['Everything in Project-Based', 'Dedicated AI Experts', 'Continuous Development', 'Proactive Optimization', 'Strategic Partnership'],
        cta: 'Contact Sales',
        isFeatured: false,
      },
    ];

  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto">
          <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">Engagement Models</h3>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Flexible Ways to Work With Us</h2>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => (
            <AnimatedSection key={plan.name} delay={`delay-${200 * (index + 2)}`}>
                <div className={`relative rounded-2xl p-8 h-full flex flex-col ${plan.isFeatured ? 'bg-blue-600 text-white transform lg:scale-105 shadow-2xl' : 'bg-white text-gray-900 shadow-xl'}`}>
                    <h3 className="text-xl font-bold">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                        {plan.priceSuffix && <span className={`${plan.isFeatured ? 'text-blue-200' : 'text-gray-500'}`}>{plan.priceSuffix}</span>}
                    </div>
                    <p className={`mt-2 text-sm ${plan.isFeatured ? 'text-blue-200' : 'text-gray-600'}`}>{plan.description}</p>
                    <ul className="mt-8 space-y-4 text-sm flex-grow">
                        {plan.features.map(feature => (
                        <li key={feature} className="flex items-center gap-3">
                            <CheckIcon className={`h-5 w-5 ${plan.isFeatured ? 'text-green-300' : 'text-blue-500'}`} />
                            <span>{feature}</span>
                        </li>
                        ))}
                    </ul>
                    <a href="#" className={`mt-10 block w-full text-center font-semibold py-3.5 rounded-lg transition-colors ${plan.isFeatured ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                        {plan.cta}
                    </a>
                </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;