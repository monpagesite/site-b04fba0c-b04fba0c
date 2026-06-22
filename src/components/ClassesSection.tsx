import { useEffect, useRef } from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ClassesSection() {
  const { classes } = siteContent;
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
    <section id="classes" ref={sectionRef} className="bg-[#0A0A0A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <div className="text-[#39FF14] text-sm uppercase tracking-widest font-bold mb-4 font-['Sarabun']">
            {classes.label}
          </div>
          <h2 className="font-['Black_Ops_One'] text-4xl md:text-6xl text-[#F5F5F5] tracking-[-0.02em]">
            {classes.heading}
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.items.map((classItem, index) => (
            <div
              key={classItem.id}
              data-reveal
              className={`opacity-0 translate-y-8 transition-all duration-700 ${
                classItem.featured ? 'lg:col-span-2' : ''
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`bg-[#1A1A1A] border-3 border-[#2A2A2A] p-8 h-full hover:border-[#39FF14] transition-all duration-300 group ${
                  classItem.featured ? 'relative overflow-hidden' : ''
                }`}
              >
                {classItem.featured && (
                  <div className="absolute top-4 right-4 bg-[#FF4500] text-[#0A0A0A] px-3 py-1 text-xs uppercase font-bold tracking-wide">
                    แนะนำ
                  </div>
                )}

                {/* Level Badge */}
                <div className="inline-block bg-[#151515] border border-[#39FF14] text-[#39FF14] px-3 py-1 text-xs uppercase font-bold tracking-wide mb-4">
                  {classItem.level}
                </div>

                {/* Class Name */}
                <h3 className="font-['Black_Ops_One'] text-2xl md:text-3xl text-[#F5F5F5] mb-4 group-hover:text-[#39FF14] transition-colors duration-300">
                  {classItem.name}
                </h3>

                {/* Description */}
                <p className="font-['Sarabun'] text-base text-[#888888] leading-relaxed mb-6">
                  {classItem.description}
                </p>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-[#2A2A2A]">
                  <div className="flex items-center gap-2 text-[#888888]">
                    <Clock size={16} className="text-[#39FF14]" />
                    <span className="text-sm font-['Sarabun']">{classItem.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#888888]">
                    <TrendingUp size={16} className="text-[#39FF14]" />
                    <span className="text-sm font-['Sarabun']">{classItem.level}</span>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-6 text-[#39FF14] font-bold uppercase text-sm tracking-wide hover:gap-4 transition-all duration-200"
                >
                  <span>จองเลย</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
