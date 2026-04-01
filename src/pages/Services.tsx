import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { CLINIC_INFO, SERVICES } from '../constants';

export default function Services() {
  return (
    <>
      <SEO 
        title={`Our Services | ${CLINIC_INFO.name}`} 
        description="Comprehensive dental services in Raebareli including RCT, Dental Implants, Crown & Bridge, Surgical Extraction, and Kids Dental Care."
      />
      
      {/* Header */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Our Specialized Services
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Advanced dental treatments tailored to your needs in Raebareli.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={index % 2 !== 0 ? 'lg:order-2' : ''}
                >
                  <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
                    Service {index + 1}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">{service.title}</h2>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                    {service.fullDesc}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircle2 className="text-green-500" size={20} />
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((b, i) => (
                          <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircle2 className="text-blue-500" size={20} />
                        When is it needed?
                      </h3>
                      <ul className="space-y-2">
                        {service.whenNeeded.map((w, i) => (
                          <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 shrink-0" />
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95"
                  >
                    Book Consultation
                    <ArrowRight size={20} />
                  </Link>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className={`relative ${index % 2 !== 0 ? 'lg:order-1' : ''}`}
                >
                  <div className="absolute -inset-4 bg-blue-50 rounded-[40px] -z-10 rotate-2" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="rounded-[32px] shadow-2xl w-full h-[400px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto bg-white p-12 rounded-[40px] shadow-xl border border-slate-100">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Not sure which treatment you need?</h2>
            <p className="text-slate-600 text-lg mb-10">
              Book a free consultation today and let our experts guide you to the best solution for your dental health.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-700 transition-all shadow-2xl hover:shadow-blue-200 active:scale-95"
            >
              <Calendar size={24} />
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
