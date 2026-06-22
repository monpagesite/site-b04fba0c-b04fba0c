import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
  const { contact } = siteContent;
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('ขอบคุณที่ติดต่อเรา! เราจะติดต่อกลับโดยเร็วที่สุด');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-[#1A1A1A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <div className="text-[#39FF14] text-sm uppercase tracking-widest font-bold mb-4 font-['Sarabun']">
            {contact.label}
          </div>
          <h2 className="font-['Black_Ops_One'] text-4xl md:text-6xl text-[#F5F5F5] tracking-[-0.02em] mb-4">
            {contact.heading}
          </h2>
          <p className="font-['Sarabun'] text-lg text-[#888888] max-w-2xl mx-auto">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-[#F5F5F5] mb-2 uppercase tracking-wide font-['Sarabun']">
                  {contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0A0A] border-2 border-[#2A2A2A] text-[#F5F5F5] px-4 py-3 focus:border-[#39FF14] focus:outline-none transition-colors duration-200 font-['Sarabun']"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-[#F5F5F5] mb-2 uppercase tracking-wide font-['Sarabun']">
                  {contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0A0A] border-2 border-[#2A2A2A] text-[#F5F5F5] px-4 py-3 focus:border-[#39FF14] focus:outline-none transition-colors duration-200 font-['Sarabun']"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-[#F5F5F5] mb-2 uppercase tracking-wide font-['Sarabun']">
                  {contact.form.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0A0A] border-2 border-[#2A2A2A] text-[#F5F5F5] px-4 py-3 focus:border-[#39FF14] focus:outline-none transition-colors duration-200 font-['Sarabun']"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-[#F5F5F5] mb-2 uppercase tracking-wide font-['Sarabun']">
                  {contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-[#0A0A0A] border-2 border-[#2A2A2A] text-[#F5F5F5] px-4 py-3 focus:border-[#39FF14] focus:outline-none transition-colors duration-200 resize-none font-['Sarabun']"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#39FF14] text-[#0A0A0A] px-8 py-4 text-sm uppercase font-bold tracking-wide border-3 border-[#39FF14] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#39FF14] transition-all duration-200"
              >
                {contact.form.submit}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 delay-200">
            <div className="bg-[#151515] border-3 border-[#2A2A2A] p-8 h-full">
              <h3 className="font-['Black_Ops_One'] text-2xl text-[#F5F5F5] mb-6">
                ข้อมูลติดต่อ
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#39FF14] p-3">
                    <Phone size={20} className="text-[#0A0A0A]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold text-[#888888] mb-1 tracking-wide font-['Sarabun']">
                      โทรศัพท์
                    </div>
                    <a
                      href={`tel:${contact.info.phone}`}
                      className="text-[#F5F5F5] hover:text-[#39FF14] transition-colors duration-200 font-['Sarabun']"
                    >
                      {contact.info.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#39FF14] p-3">
                    <Mail size={20} className="text-[#0A0A0A]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold text-[#888888] mb-1 tracking-wide font-['Sarabun']">
                      อีเมล
                    </div>
                    <a
                      href={`mailto:${contact.info.email}`}
                      className="text-[#F5F5F5] hover:text-[#39FF14] transition-colors duration-200 font-['Sarabun']"
                    >
                      {contact.info.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#39FF14] p-3">
                    <MapPin size={20} className="text-[#0A0A0A]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold text-[#888888] mb-1 tracking-wide font-['Sarabun']">
                      ที่อยู่
                    </div>
                    <p className="text-[#F5F5F5] font-['Sarabun'] leading-relaxed">
                      {contact.info.address}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-[#39FF14] p-3">
                    <Clock size={20} className="text-[#0A0A0A]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold text-[#888888] mb-1 tracking-wide font-['Sarabun']">
                      เวลาทำการ
                    </div>
                    <div className="space-y-1 font-['Sarabun']">
                      {contact.info.hours.map((hour, idx) => (
                        <div key={idx} className="flex justify-between gap-4 text-[#F5F5F5]">
                          <span>{hour.day}</span>
                          <span className="text-[#888888]">{hour.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 h-48 bg-[#0A0A0A] border-2 border-[#2A2A2A] flex items-center justify-center">
                <MapPin size={48} className="text-[#2A2A2A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
