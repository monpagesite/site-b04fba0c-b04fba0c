import { useEffect, useRef } from 'react';
import { Award, Target } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TrainersSection() {
  const { trainers } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-reveal');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="trainers" ref={sectionRef} className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <div className="text-[#39FF14] text-sm uppercase tracking-widest font-bold mb-4 font-['Sarabun']">
            {trainers.label}
          </div>
          <h2 className="font-['Black_Ops_One'] text-4xl md:text-6xl text-[#F5F5F5] tracking-[-0.02em]">
            {trainers.heading}
          </h2>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.items.map((trainer, index) => (
            <div
              key={trainer.id}
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-[#151515] border-3 border-[#2A2A2A] overflow-hidden hover:border-[#39FF14] transition-all duration-300">
                {/* Image Placeholder with Gradient */}
                <div className="relative h-80 bg-gradient-to-br from-[#2A2A2A] via-[#1A1A1A] to-[#0A0A0A] flex items-center justify-center overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80`}
                    alt={trainer.name}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
                  
                  {/* Title Badge */}
                  <div className="absolute bottom-4 left-4 bg-[#39FF14] text-[#0A0A0A] px-3 py-1 text-xs uppercase font-bold tracking-wide">
                    {trainer.title}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Name */}
                  <h3 className="font-['Black_Ops_One'] text-xl md:text-2xl text-[#F5F5F5] mb-2 group-hover:text-[#39FF14] transition-colors duration-300">
                    {trainer.name}
                  </h3>

                  {/* Credentials */}
                  <div className="flex items-start gap-2 mb-4 pb-4 border-b border-[#2A2A2A]">
                    <Award size={16} className="text-[#39FF14] mt-1 flex-shrink-0" />
                    <p className="font-['Sarabun'] text-sm text-[#888888] leading-relaxed">
                      {trainer.credentials}
                    </p>
                  </div>

                  {/* Specialties */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#888888]">
                      <Target size={14} className="text-[#39FF14]" />
                      <span className="text-xs uppercase font-bold tracking-wide font-['Sarabun']">
                        ความเชี่ยวชาญ
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="bg-[#0A0A0A] border border-[#2A2A2A] text-[#888888] px-2 py-1 text-xs font-['Sarabun']"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12" data-reveal>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-[#39FF14] text-[#0A0A0A] px-8 py-4 text-sm uppercase font-bold tracking-wide border-3 border-[#39FF14] hover:translate-y-[-4px] hover:shadow-[6px_6px_0_#39FF14] transition-all duration-200"
          >
            <span>จองคลาสกับครูมืออาชีพ</span>
          </a>
        </div>
      </div>
    </section>
  );
}
