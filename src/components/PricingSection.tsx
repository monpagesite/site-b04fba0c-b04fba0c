import { useEffect, useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function PricingSection() {
  const { pricing } = siteContent;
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
    <section id="pricing" ref={sectionRef} className="bg-[#0A0A0A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <div className="text-[#39FF14] text-sm uppercase tracking-widest font-bold mb-4 font-['Sarabun']">
            {pricing.label}
          </div>
          <h2 className="font-['Black_Ops_One'] text-4xl md:text-6xl text-[#F5F5F5] tracking-[-0.02em]">
            {pricing.heading}
          </h2>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricing.items.map((plan, index) => (
            <div
              key={plan.id}
              data-reveal
              className={`opacity-0 translate-y-8 transition-all duration-700 ${
                plan.recommended ? 'md:scale-105' : ''
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`bg-[#1A1A1A] border-3 p-8 h-full flex flex-col relative ${
                  plan.recommended
                    ? 'border-[#39FF14] shadow-[6px_6px_0_#39FF14]'
                    : 'border-[#2A2A2A] hover:border-[#39FF14] transition-all duration-300'
                }`}
              >
                {/* Recommended Badge */}
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#FF4500] text-[#0A0A0A] px-4 py-1 text-xs uppercase font-bold tracking-wide flex items-center gap-1">
                    <Sparkles size={12} />
                    <span>แนะนำ</span>
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="font-['Black_Ops_One'] text-2xl md:text-3xl text-[#F5F5F5] mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-[#2A2A2A]">
                  <div className="flex items-baseline gap-2">
                    <span className="font-['Black_Ops_One'] text-5xl text-[#39FF14]">
                      {plan.price}
                    </span>
                  </div>
                  <div className="text-sm text-[#888888] mt-1 font-['Sarabun']">
                    {plan.unit}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check
                        size={20}
                        className={`flex-shrink-0 mt-0.5 ${
                          plan.recommended ? 'text-[#39FF14]' : 'text-[#888888]'
                        }`}
                      />
                      <span className="font-['Sarabun'] text-sm text-[#888888] leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className={`block text-center py-4 text-sm uppercase font-bold tracking-wide transition-all duration-200 ${
                    plan.recommended
                      ? 'bg-[#39FF14] text-[#0A0A0A] border-3 border-[#39FF14] hover:translate-y-[-2px]'
                      : 'border-3 border-[#F5F5F5] text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A]'
                  }`}
                >
                  เลือกแพ็กเกจนี้
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12" data-reveal>
          <p className="font-['Sarabun'] text-sm text-[#888888]">
            ทุกแพ็กเกจรวมอุปกรณ์ครบครัน • ไม่มีค่าธรรมเนียมแรกเข้า • ยกเลิกได้ทุกเมื่อ
          </p>
        </div>
      </div>
    </section>
  );
}
