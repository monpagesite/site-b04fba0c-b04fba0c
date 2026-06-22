import { Facebook, Instagram, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  facebook: Facebook,
  instagram: Instagram,
  messageCircle: MessageCircle,
};

export default function Footer() {
  const { footer, contact } = siteContent;

  return (
    <footer className="bg-[#0A0A0A] border-t-3 border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-['Black_Ops_One'] text-2xl text-[#F5F5F5] mb-4">
              <span>มวยไทย</span>
              <span className="text-[#39FF14]">ยิม</span>
            </h3>
            <p className="font-['Sarabun'] text-sm text-[#888888] leading-relaxed mb-6">
              {footer.tagline}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {footer.social.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    className="bg-[#151515] border-2 border-[#2A2A2A] p-3 hover:border-[#39FF14] hover:bg-[#39FF14] hover:text-[#0A0A0A] transition-all duration-200 group"
                    aria-label={social.platform}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Sarabun'] text-sm uppercase font-bold text-[#F5F5F5] tracking-wide mb-4">
              ลิงก์ด่วน
            </h4>
            <ul className="space-y-3 font-['Sarabun']">
              {['เกี่ยวกับ', 'คลาส', 'ครูมวย', 'ราคา', 'ติดต่อ'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-[#888888] hover:text-[#39FF14] transition-colors duration-200 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-['Sarabun'] text-sm uppercase font-bold text-[#F5F5F5] tracking-wide mb-4">
              ติดต่อเรา
            </h4>
            <ul className="space-y-3 font-['Sarabun']">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[#39FF14] mt-1 flex-shrink-0" />
                <a
                  href={`tel:${contact.info.phone}`}
                  className="text-[#888888] hover:text-[#39FF14] transition-colors duration-200 text-sm"
                >
                  {contact.info.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[#39FF14] mt-1 flex-shrink-0" />
                <a
                  href={`mailto:${contact.info.email}`}
                  className="text-[#888888] hover:text-[#39FF14] transition-colors duration-200 text-sm"
                >
                  {contact.info.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#39FF14] mt-1 flex-shrink-0" />
                <span className="text-[#888888] text-sm leading-relaxed">
                  {contact.info.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-['Sarabun'] text-sm uppercase font-bold text-[#F5F5F5] tracking-wide mb-4">
              เวลาทำการ
            </h4>
            <ul className="space-y-3 font-['Sarabun']">
              {contact.info.hours.map((hour, idx) => (
                <li key={idx} className="text-sm">
                  <div className="text-[#F5F5F5] font-semibold">{hour.day}</div>
                  <div className="text-[#888888]">{hour.time}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2A2A2A] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Sarabun'] text-sm text-[#888888]">
            {footer.copyright}
          </p>
          <div className="flex gap-6 font-['Sarabun']">
            <a href="#" className="text-[#888888] hover:text-[#39FF14] transition-colors duration-200 text-sm">
              นโยบายความเป็นส่วนตัว
            </a>
            <a href="#" className="text-[#888888] hover:text-[#39FF14] transition-colors duration-200 text-sm">
              ข้อกำหนดการใช้งาน
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
