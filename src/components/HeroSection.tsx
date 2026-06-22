import { Star, Phone, Calendar } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#0A0A0A] overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A0A0A 60%, rgba(57,255,20,0.15) 60%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-up">
            {/* Badge */}
            <span className="inline-block bg-[#39FF14] text-[#0A0A0A] px-4 py-1 text-xs uppercase font-bold tracking-wide">
              {hero.badge}
            </span>

            {/* Headline */}
            <h1 className="font-['Black_Ops_One'] text-6xl md:text-8xl leading-[0.95] tracking-[-0.03em] text-[#F5F5F5]">
              {hero.headline.line1}
              <br />
              <span className="text-[#39FF14]">{hero.headline.line2}</span>
              <br />
              {hero.headline.line3}
            </h1>

            {/* Subtext */}
            <p className="font-['Sarabun'] text-lg md:text-xl text-[#888888] max-w-xl leading-relaxed">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="group flex items-center justify-center gap-3 bg-[#39FF14] text-[#0A0A0A] px-8 py-4 text-sm uppercase font-bold tracking-wide border-3 border-[#39FF14] hover:translate-y-[-4px] hover:shadow-[6px_6px_0_#39FF14] transition-all duration-200"
              >
                <Calendar size={20} />
                <span>{hero.ctaPrimary}</span>
              </a>
              <a
                href="tel:02-XXX-XXXX"
                className="group flex items-center justify-center gap-3 border-3 border-[#F5F5F5] text-[#F5F5F5] px-8 py-4 text-sm uppercase font-bold tracking-wide hover:bg-[#F5F5F5] hover:text-[#0A0A0A] transition-all duration-200"
              >
                <Phone size={20} />
                <span>{hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Trust Indicator */}
            <div className="flex items-center gap-2 pt-2">
              <div className="flex text-[#39FF14]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm text-[#888888] font-['Sarabun']">{hero.trustIndicator}</span>
            </div>
          </div>

          {/* Right Column - Geometric Pattern */}
          <div className="hidden lg:flex items-center justify-center relative h-[500px]">
            <div className="absolute w-64 h-64 border-4 border-[#39FF14] rotate-12 transform translate-x-[-20px] translate-y-[-20px]"></div>
            <div className="absolute w-64 h-64 border-4 border-[#FF4500] rotate-[-6deg] transform translate-x-[10px] translate-y-[10px]"></div>
            <div className="absolute w-64 h-64 border-4 border-[#F5F5F5] rotate-[24deg] transform translate-x-[20px] translate-y-[30px] opacity-30"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#39FF14] rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-[#39FF14] rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
