
import React from 'react';
import AnimatedSection from './AnimatedSection';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, role, avatarUrl }) => (
    <div className="bg-white/80 p-6 rounded-2xl shadow-lg ring-1 ring-black ring-opacity-5 h-full">
        <p className="text-gray-700">"{quote}"</p>
        <div className="mt-4 flex items-center gap-3">
            <img src={avatarUrl} alt={name} className="h-10 w-10 rounded-full" />
            <div>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="text-sm text-gray-500">{role}</p>
            </div>
        </div>
    </div>
);


const Testimonials: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
            "F.A.C.E.Y's team delivered a solution that exceeded all expectations."
          </h2>
          <div className="mt-6 flex justify-center items-center gap-3">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop&facepad=2&fit=facearea" alt="Jane Doe" className="h-12 w-12 rounded-full" />
            <div>
                <p className="font-semibold text-gray-900">Jane Doe</p>
                <p className="text-gray-500">COO, Innovate Corp</p>
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay="delay-200">
                <TestimonialCard 
                    quote="Their strategic insights were a game-changer. We now have a clear AI roadmap that has already started to yield significant results."
                    name="John Smith"
                    role="CEO, QuantumLeap Tech"
                    avatarUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&facepad=2&fit=facearea"
                />
            </AnimatedSection>
            <AnimatedSection delay="delay-300">
                 <TestimonialCard 
                    quote="The integration process was flawless. The AI-powered automation they built has saved us over 20 hours of manual work per week."
                    name="Emily White"
                    role="Head of Operations, Apex Logistics"
                    avatarUrl="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop&facepad=2&fit=facearea"
                />
            </AnimatedSection>
            <AnimatedSection delay="delay-400">
                 <TestimonialCard 
                    quote="The ROI was clear within the first quarter. F.A.C.E.Y's custom model improved our predictive accuracy by over 30%."
                    name="David Green"
                    role="Founder, Verde Finance"
                    avatarUrl="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop&facepad=2&fit=facearea"
                />
            </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;