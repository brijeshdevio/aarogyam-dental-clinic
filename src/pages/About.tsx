import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Heart, Users, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { CLINIC_INFO } from '../constants';

export default function About() {
  const features = [
    {
      icon: <Award className="text-blue-600" size={32} />,
      title: "Experienced Care",
      desc: "Our team consists of highly qualified dental professionals with years of experience in complex procedures."
    },
    {
      icon: <ShieldCheck className="text-green-600" size={32} />,
      title: "Hygiene Focused",
      desc: "We follow strict sterilization protocols to ensure a safe and clean environment for every patient."
    },
    {
      icon: <Heart className="text-red-500" size={32} />,
      title: "Patient Centric",
      desc: "We listen to your concerns and provide personalized treatment plans that fit your needs and budget."
    },
    {
      icon: <Users className="text-purple-600" size={32} />,
      title: "Family Friendly",
      desc: "From toddlers to seniors, we provide specialized care for every member of your family."
    }
  ];

  return (
    <>
      <SEO 
        title={`About Us | ${CLINIC_INFO.name}`} 
        description="Learn more about Aarogyam Dental Clinic, the best dental clinic in Raebareli. Our mission is to provide affordable and quality dental care."
      />
      
      {/* Header */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            About Aarogyam Dental Clinic
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Your trusted partner for advanced dental care in Raebareli.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
                Redefining Dental Excellence <br />
                <span className="text-blue-600">in Raebareli</span>
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Aarogyam Dental Clinic was founded with a simple mission: to provide high-quality, affordable, and painless dental treatments to the people of Raebareli. Located in the heart of the city at Habibulla Nagar, we bring together expert doctors and the latest dental technology.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Whether it's a routine check-up or a complex surgical procedure, we ensure that every patient walks out with a confident and healthy smile. Our clinic is designed to be comfortable and stress-free, especially for children and those with dental anxiety.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500" size={24} />
                  <span className="font-bold text-slate-800">100% Sterilized Environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500" size={24} />
                  <span className="font-bold text-slate-800">Modern Digital X-Ray & Equipment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500" size={24} />
                  <span className="font-bold text-slate-800">Affordable & Transparent Pricing</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://picsum.photos/seed/dental-about/800/800" 
                alt="Clinic Interior" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-blue-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-extrabold mb-1">10+</p>
                <p className="text-sm font-bold uppercase tracking-wider">Years of Experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Why Choose Us?</h2>
            <p className="text-slate-600">We combine expertise with empathy to provide the best dental experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all"
              >
                <div className="mb-6">{f.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Ready for a Healthier Smile?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="bg-white text-blue-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl"
            >
              Book Appointment
            </Link>
            <a 
              href={`tel:${CLINIC_INFO.phone}`}
              className="bg-blue-600 text-white border-2 border-white/30 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
