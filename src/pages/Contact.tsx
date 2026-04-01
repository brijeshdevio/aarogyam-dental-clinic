import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { CLINIC_INFO, SERVICES } from '../constants';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <>
      <SEO 
        title={`Contact Us | ${CLINIC_INFO.name}`} 
        description="Contact Aarogyam Dental Clinic in Raebareli. Book an appointment for RCT, Implants, or Kids Dental Care. Call us at +91 9076837176."
      />
      
      {/* Header */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Contact Us
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            We are here to help you achieve your perfect smile.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Get in Touch</h2>
              <p className="text-slate-600 text-lg mb-12 leading-relaxed">
                Have questions about our treatments or want to book an appointment? Reach out to us via phone, WhatsApp, or the contact form.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Our Location</h3>
                    <p className="text-slate-600">{CLINIC_INFO.address}</p>
                    <p className="text-slate-500 text-sm mt-1 font-medium">Plus Code: {CLINIC_INFO.plusCode}</p>
                    <a 
                      href={CLINIC_INFO.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-bold text-sm hover:underline mt-2 inline-block"
                    >
                      Get Directions on Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Call or WhatsApp</h3>
                    <p className="text-slate-600">{CLINIC_INFO.phone}</p>
                    <div className="flex gap-4 mt-3">
                      <a 
                        href={`tel:${CLINIC_INFO.phone}`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-blue-700 transition-all"
                      >
                        Call Now
                      </a>
                      <a 
                        href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-green-600 transition-all flex items-center gap-2"
                      >
                        <MessageCircle size={16} fill="currentColor" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">Opening Hours</h3>
                    <p className="text-slate-600">{CLINIC_INFO.openingHours.weekdays}</p>
                    <p className="text-slate-600">{CLINIC_INFO.openingHours.sunday}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Appointment Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 md:p-12 rounded-[40px] shadow-sm border border-slate-100"
            >
              {formState === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Appointment Requested!</h3>
                  <p className="text-slate-600 mb-8">
                    Thank you for reaching out. We will call you back shortly to confirm your appointment.
                  </p>
                  <button 
                    onClick={() => setFormState('idle')}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-8">Book an Appointment</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe"
                          className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                        <input 
                          required
                          type="tel" 
                          placeholder="+91 98765 43210"
                          className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Select Service</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all appearance-none">
                        <option value="">General Consultation</option>
                        {SERVICES.map(s => (
                          <option key={s.id} value={s.id}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Message (Optional)</label>
                      <textarea 
                        rows={4}
                        placeholder="Tell us about your dental concern..."
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white transition-all"
                      ></textarea>
                    </div>
                    
                    <button 
                      disabled={formState === 'submitting'}
                      type="submit"
                      className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {formState === 'submitting' ? 'Sending...' : (
                        <>
                          <Send size={20} />
                          Send Request
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-slate-500">
                      By clicking send, you agree to be contacted by our team.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[500px] w-full">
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
      </section>
    </>
  );
}
