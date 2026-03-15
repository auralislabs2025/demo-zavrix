import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const locations = [
  {
    city: 'Abu Dhabi',
    description: 'Capital operations & government partnerships',
  },
  {
    city: 'Dubai',
    description: 'Commercial headquarters & logistics hub',
  },
  {
    city: 'Northern Emirates',
    description: 'Regional services & community transport',
  },
];

export default function Presence() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-steel text-sm font-semibold tracking-widest uppercase">
            Our Presence
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-deep tracking-tight">
            Established across the UAE
          </h2>
          <p className="mt-4 text-slate-mid text-lg max-w-xl mx-auto">
            With operations spanning the length of the Emirates, we deliver
            localised expertise with national reach.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {locations.map((loc) => (
            <div
              key={loc.city}
              className="flex items-start gap-4 p-8 rounded-lg bg-cream border border-gray-100"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center">
                <MapPin size={18} className="text-navy" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-deep">
                  {loc.city}
                </h3>
                <p className="mt-1 text-sm text-slate-mid">
                  {loc.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
