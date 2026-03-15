import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';

const insights = [
  {
    category: 'Logistics',
    title: 'UAE Ports Record Highest Throughput in Regional Trade Expansion',
    excerpt:
      "The UAE's strategic investments in port infrastructure are yielding record container throughput, positioning the nation as the Gulf's primary logistics gateway.",
    date: 'Mar 12, 2026',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&q=80',
  },
  {
    category: 'Tourism',
    title: 'Sustainable Tourism Initiatives Reshaping the Emirates Hospitality Sector',
    excerpt:
      'New eco-tourism certifications and desert conservation programs are attracting a growing segment of responsible travellers to the UAE.',
    date: 'Mar 8, 2026',
    image:
      'https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=600&q=80',
  },
  {
    category: 'Transport',
    title: "Smart Mobility Solutions Driving UAE's Urban Transport Revolution",
    excerpt:
      'From autonomous vehicles to integrated transit apps, the UAE continues to lead in adopting intelligent transport technologies.',
    date: 'Mar 3, 2026',
    image:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Insights() {
  return (
    <section id="insights" className="py-24 lg:py-32 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div>
            <span className="text-steel text-sm font-semibold tracking-widest uppercase">
              Insights
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-deep tracking-tight">
              Latest news &amp; market perspectives
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-steel transition-colors whitespace-nowrap"
          >
            View all insights
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {insights.map((item) => (
            <motion.article
              key={item.title}
              variants={itemVariants}
              style={{ border: '0.5px solid #E5E7EB' }}
              className="group bg-white rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-steel tracking-widest uppercase">
                    {item.category}
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1 text-xs text-slate-light">
                    <Calendar size={12} />
                    {item.date}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-deep leading-snug group-hover:text-navy transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-mid leading-relaxed line-clamp-3">
                  {item.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
