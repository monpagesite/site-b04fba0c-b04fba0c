import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navigation = [
  { name: 'เกี่ยวกับ', href: '#about' },
  { name: 'คลาส', href: '#classes' },
  { name: 'ครูมวย', href: '#trainers' },
  { name: 'ราคา', href: '#pricing' },
  { name: 'ติดต่อ', href: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#151515]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="text-2xl font-black text-[#F5F5F5] tracking-tight">
          <span className="font-['Black_Ops_One']">มวยไทย</span>
          <span className="text-[#39FF14]">ยิม</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[#F5F5F5] hover:text-[#39FF14] transition-colors duration-200 text-sm font-semibold uppercase tracking-wide"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-[#39FF14] text-[#0A0A0A] px-6 py-3 text-xs uppercase font-bold tracking-wide hover:translate-y-[-2px] hover:shadow-[4px_4px_0_#39FF14] transition-all duration-200"
        >
          <Phone size={16} />
          <span>ติดต่อเรา</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#F5F5F5] p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#151515] border-t border-[#2A2A2A]">
          <div className="px-6 py-6 space-y-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[#F5F5F5] hover:text-[#39FF14] transition-colors duration-200 text-base font-semibold uppercase tracking-wide py-2"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#39FF14] text-[#0A0A0A] px-6 py-4 text-sm uppercase font-bold tracking-wide w-full mt-4"
            >
              <Phone size={16} />
              <span>ติดต่อเรา</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
