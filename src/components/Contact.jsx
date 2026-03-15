import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const serviceOptions = [
  'Logistics & Supply Chain',
  'Tourism & Hospitality',
  'Transportation Services',
  'General Inquiry',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-warm-gray">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <span className="text-steel text-sm font-semibold tracking-widest uppercase">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy tracking-tight">
              Let&apos;s discuss your requirements
            </h2>
            <p className="mt-4 text-slate-mid text-lg leading-relaxed">
              Whether you need logistics support, tourism services, or transport
              solutions — our team is ready to help.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center">
                  <Mail size={18} className="text-navy" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-deep">Email</p>
                  <a
                    href="mailto:info@zavrix.ae"
                    className="text-sm text-slate-mid hover:text-navy transition-colors"
                  >
                    info@zavrix.ae
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center">
                  <Phone size={18} className="text-navy" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-deep">Phone</p>
                  <a
                    href="tel:+97142001234"
                    className="text-sm text-slate-mid hover:text-navy transition-colors"
                  >
                    +971 4 200 1234
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center">
                  <MapPin size={18} className="text-navy" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-deep">Head Office</p>
                  <p className="text-sm text-slate-mid">
                    Bay Gate Tower, Business Bay
                    <br />
                    Dubai, UAE
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div
              style={{ border: '0.5px solid #E5E7EB' }}
              className="bg-white rounded-lg p-8 lg:p-10 shadow-sm"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12"
                >
                  <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-navy mb-2">
                    Thank you for reaching out
                  </h3>
                  <p className="text-slate-mid text-sm max-w-sm mx-auto">
                    Our team will review your inquiry and get back to you within
                    24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', company: '', service: '', message: '' });
                    }}
                    className="mt-6 text-sm font-medium text-steel hover:text-navy transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-deep mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors placeholder:text-slate-light/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-deep mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors placeholder:text-slate-light/60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-deep mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+971 XX XXX XXXX"
                        className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors placeholder:text-slate-light/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-slate-deep mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors placeholder:text-slate-light/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-deep mb-1.5">
                      Service of Interest <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors text-slate-deep appearance-none"
                    >
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-deep mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements..."
                      className="w-full px-4 py-3 text-sm bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-steel focus:ring-1 focus:ring-steel/30 transition-colors resize-none placeholder:text-slate-light/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-navy text-white text-sm font-medium px-7 py-3.5 rounded hover:bg-navy-light transition-colors duration-200 w-full sm:w-auto justify-center"
                  >
                    Send Message
                    <Send size={15} />
                  </button>

                  <p className="text-xs text-slate-light mt-2">
                    By submitting, you agree to our privacy policy. We&apos;ll respond within 24 hours.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
