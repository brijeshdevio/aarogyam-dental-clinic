import { motion } from "motion/react";
import {
  Phone,
  Calendar,
  ShieldCheck,
  Zap,
  Award,
  ArrowRight,
  MapPin,
  Star,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { CLINIC_INFO, SERVICES, TESTIMONIALS, FAQS } from "../constants";
import heroImage from "../assets/hero.jpeg";

export default function Home() {
  return (
    <>
      <SEO />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-50 to-white pt-10">
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block ">
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-blue-50/50 z-10 p-5 rounded-3xl overflow-hidden" />
          <img
            src={heroImage}
            alt="Advanced Dental Care"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
                Best Dentist in Raebareli
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                Advanced Dental Care <br />
                <span className="text-blue-600">in Raebareli</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
                Expert solutions for RCT, Implants, Crowns & Kids Dental Care.
                Experience painless treatment with modern technology at
                Habibulla Nagar.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 active:scale-95"
                >
                  <Calendar size={20} />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex items-center justify-center gap-2 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-50 transition-all active:scale-95"
                >
                  <Phone size={20} />
                  Call Now
                </a>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                  <Award size={24} />
                </div>
                <span className="text-sm font-bold text-slate-700">
                  Experienced Care
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Zap size={24} />
                </div>
                <span className="text-sm font-bold text-slate-700">
                  Modern Equipment
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <ShieldCheck size={24} />
                </div>
                <span className="text-sm font-bold text-slate-700">
                  Affordable Pricing
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Our Specialized Services
            </h2>
            <p className="text-slate-600">
              We offer a wide range of dental treatments in Raebareli using the
              latest techniques and equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-50 rounded-3xl p-8 hover:bg-blue-600 transition-all duration-500 hover:-translate-y-2 shadow-sm hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                  {index === 0 ? (
                    <Zap size={32} />
                  ) : index === 1 ? (
                    <ShieldCheck size={32} />
                  ) : (
                    <Award size={32} />
                  )}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 group-hover:text-blue-50 transition-colors">
                  {service.shortDesc}
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-blue-600 font-bold group-hover:text-white transition-colors"
                >
                  Learn More <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-slate-600">
              Real stories from people who trusted us with their smiles in
              Raebareli.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    {t.name[0]}
                  </div>
                  <span className="font-bold text-slate-900">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="group bg-slate-50 rounded-2xl p-6 cursor-pointer"
              >
                <summary className="flex justify-between items-center font-bold text-lg text-slate-900 list-none">
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className="group-open:rotate-180 transition-transform"
                  />
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Contact Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-8">
                Visit Our Clinic <br />
                <span className="text-blue-400">in Raebareli</span>
              </h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <MapPin className="text-blue-400 shrink-0 mt-1" />
                  <p className="text-slate-300 text-lg">
                    {CLINIC_INFO.address}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-blue-400 shrink-0" />
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="text-slate-300 text-lg hover:text-white transition-colors"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>
              <a
                href={CLINIC_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-400 hover:text-white transition-all shadow-xl"
              >
                Get Directions on Maps
                <ArrowRight size={20} />
              </a>
            </div>

            <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.846549320478!2d81.2408!3d26.2261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399ba14c44444445%3A0x4444444444444444!2sAarogyam%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aarogyam Dental Clinic Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
