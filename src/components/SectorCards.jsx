import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const sectors = [
  {
    title: 'Logistics & Supply Chain',
    description:
      'End-to-end supply chain management, warehousing, and freight forwarding across the Gulf region and beyond.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    tag: 'Logistics',
  },
  {
    title: 'Tourism & Hospitality',
    description:
      'Curating premium travel experiences, destination management, and hospitality services across the Emirates.',
    image:
      'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80',
    tag: 'Tourism',
  },
  {
    title: 'Transportation Services',
    description:
      'Fleet management, passenger transport, and infrastructure solutions connecting communities across the UAE.',
    image:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
    tag: 'Transport',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function SectorCards() {
  return (
    <section id="sectors" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-steel text-sm font-semibold tracking-widest uppercase">
            Our Sectors
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-deep tracking-tight">
            Integrated expertise across key industries
          </h2>
          <p className="mt-4 text-slate-mid text-lg leading-relaxed">
            We operate at the intersection of logistics, tourism, and transport
            — delivering value through deep sector knowledge and regional insight.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {sectors.map((sector) => (
            <motion.article
              key={sector.title}
              variants={cardVariants}
              style={{ border: '0.5px solid #E5E7EB' }}
              className="group relative bg-white rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/5" />
                <span className="absolute bottom-4 left-4 text-white/90 text-xs font-semibold tracking-widest uppercase bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded">
                  {sector.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold text-slate-deep group-hover:text-navy transition-colors duration-200">
                    {sector.title}
                  </h3>
                  <ArrowUpRight
                    size={20}
                    className="text-slate-light group-hover:text-steel transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 mt-1"
                  />
                </div>
                <p className="mt-3 text-slate-mid text-sm leading-relaxed">
                  {sector.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
