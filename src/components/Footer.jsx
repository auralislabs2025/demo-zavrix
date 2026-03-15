import { Mail, Phone, MapPin, Building2 } from 'lucide-react';
import ZavrixLogo from './ZavrixLogo';

const footerLinks = {
  Services: ['Logistics & Supply Chain', 'Tourism & Hospitality', 'Transportation Services'],
  Company: ['About Us', 'Leadership', 'Careers', 'Partners'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const offices = [
  {
    city: 'Dubai',
    address: 'Office 1201, Bay Gate Tower',
    area: 'Business Bay, Dubai, UAE',
    phone: '+971 4 200 1234',
  },
  {
    city: 'Abu Dhabi',
    address: 'Unit 305, Al Khatem Tower',
    area: 'Abu Dhabi Global Market, ADGM Square',
    phone: '+971 2 400 5678',
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <ZavrixLogo variant="light" />
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              A UAE-based multidisciplinary group delivering integrated solutions
              across logistics, tourism, and transportation.
            </p>
            <div className="space-y-3 text-sm text-white/60">
              <a href="mailto:info@zavrix.ae" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={14} />
                info@zavrix.ae
              </a>
              <a href="tel:+97142001234" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} />
                +971 4 200 1234
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold tracking-wide uppercase mb-4 text-white/80">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* UAE Offices */}
        <div className="mt-14 pt-10 border-t border-white/10">
          <div className="flex items-center gap-2 mb-6">
            <Building2 size={16} className="text-steel" />
            <h4 className="text-sm font-semibold tracking-wide uppercase text-white/80">
              UAE Offices
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-12">
            {offices.map((office) => (
              <div key={office.city} className="flex items-start gap-3">
                <MapPin size={14} className="text-steel/60 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white/90">{office.city}</p>
                  <p className="text-sm text-white/50 mt-1 leading-relaxed">
                    {office.address}
                    <br />
                    {office.area}
                  </p>
                  <a
                    href={`tel:${office.phone.replace(/\s/g, '')}`}
                    className="text-sm text-white/50 hover:text-white transition-colors mt-1.5 inline-flex items-center gap-1.5"
                  >
                    <Phone size={12} />
                    {office.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Zavrix Business Solutions. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            UAE &middot; Abu Dhabi &middot; Dubai &middot; Northern Emirates
          </p>
        </div>
      </div>
    </footer>
  );
}
