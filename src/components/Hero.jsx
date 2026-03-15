import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80"
          alt="Dubai skyline at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block text-steel text-sm font-semibold tracking-widest uppercase mb-6">
              Logistics &middot; Tourism &middot; Transport
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight"
          >
            Pioneering Progress
            <br />
            <span className="text-steel">Across the Emirates</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="mt-6 text-lg text-slate-mid leading-relaxed max-w-xl"
          >
            Zavrix Business Solutions delivers integrated services in
            logistics, tourism, and transportation — building the infrastructure
            for tomorrow&apos;s economy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#sectors"
              className="inline-flex items-center gap-2 bg-navy text-white text-sm font-medium px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200"
            >
              Explore Our Sectors
              <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-steel/40 text-navy text-sm font-medium px-7 py-3.5 rounded hover:border-steel transition-colors duration-200"
            >
              About Our Group
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border-2 border-steel/40 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-steel/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
