import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function AboutSection() {
  const { about } = siteContent;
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
    <section id="about" ref={sectionRef} className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 md:gap-16">
          {/* Left Column - Stats */}
          <div className="space-y-6">
            {about.stats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-[#151515] p-6 border-l-4 border-[#39FF14]">
                  <div className="text-5xl font-black text-[#39FF14] font-['Black_Ops_One']">
                    {stat.number}
                    {stat.unit && <span className="text-3xl ml-1">{stat.unit}</span>}
                  </div>
                  <div className="text-sm text-[#888888] mt-2 font-['Sarabun']">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Narrative */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-700 delay-200"
          >
            {/* Section Label */}
            <div className="text-[#39FF14] text-sm uppercase tracking-widest font-bold mb-4 font-['Sarabun']">
              {about.label}
            </div>

            {/* Heading */}
            <h2 className="font-['Black_Ops_One'] text-4xl md:text-5xl text-[#F5F5F5] mb-6 leading-tight tracking-[-0.02em]">
              {about.heading}
            </h2>

            {/* Body Paragraphs */}
            <div className="space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-['Sarabun'] text-base md:text-lg text-[#888888] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Additional CTA */}
            <div className="mt-8 pt-6 border-t border-[#2A2A2A]">
              <a
                href="#classes"
                className="inline-flex items-center gap-2 text-[#39FF14] font-bold uppercase text-sm tracking-wide hover:gap-4 transition-all duration-200"
              >
                <span>ดูคลาสของเรา</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
