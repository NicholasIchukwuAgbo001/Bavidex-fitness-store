import React from 'react';
import { Shield, Sparkles, Trophy, Users, CheckCircle, Activity, HeartCrack } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { value: '10+', label: 'Years in Gym Designs' },
    { value: '3,500+', label: 'Home Gyms Completed' },
    { value: '45+', label: 'Corporate Wellness Clients' },
    { value: '100%', label: 'Satisfied Athlete Rating' }
  ];

  const milestones = [
    {
      year: '2016',
      title: 'Our humble startup',
      desc: 'Bavidex was born as a specialized consulting service in Lagos, helping young athletes select heavy dumbbells and local bars.'
    },
    {
      year: '2019',
      title: 'First peninsular warehouse',
      desc: 'Moved to our flagship storage and setup assembly warehouse in Lekki, importing premium motor-grade machines directly.'
    },
    {
      year: '2022',
      title: 'Nationwide Delivery Expansion',
      desc: 'Acquired our dedicated freight trucks, securing premium home-gym assembly in all 36 state capitals of Nigeria safely.'
    },
    {
      year: '2026',
      title: 'E-commerce AI Integration',
      desc: 'Launched our modern state-of-the-art catalog integrated with server-side AI equipment advisors and seamless WhatsApp triggers.'
    }
  ];

  return (
    <div className="space-y-20 pb-16 select-none overflow-hidden">
      
      {/* Hero Header */}
      <section className="relative bg-zinc-950 text-white py-24 text-center">
        <div className="absolute inset-0 z-0 opacity-15">
          <img
            src="/images/strength_training.jpg"
            alt="Bavidex Gym Setup Team"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-brand-red font-mono text-xs font-extrabold tracking-[6px] uppercase">
            EST. 2016 • LAGOS, NIGERIA
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-white leading-none">
            About Bavidex Fitness Store
          </h1>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
            The mission-driven team behind Nigeria’s ultimate destination for heavy-duty, high-performance strength and cardiovascular fitness machines.
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="space-y-1.5">
            <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">
              Our Journey
            </span>
            <h2 className="font-heading font-extrabold text-3xl uppercase tracking-tight text-brand-dark">
              Forging Health & Power Across Nigeria
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-body">
            Founded with a pure passion to raise gym standards, we recognized that finding premium, highly durable fitness machinery in Nigeria was incredibly complex. Generic products often broke under heavy weights list loads or suffered motor failures.
          </p>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-body font-semibold text-brand-dark">
            Bavidex set out to satisfy the demand for commercial-standard gear: heavy gauge steel framing, aircraft-grade cabling stack towers, and silent magnetic flywheels. We manage everything from direct ordering, safe freight, and physical setup inside your space.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <div>
              <h4 className="font-heading font-extrabold text-sm text-gray-900 uppercase">Our Core Mission</h4>
              <p className="text-xs text-gray-400 mt-1">To construct highly secure, inspiring workout spaces in homes and centers across Africa.</p>
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-gray-900 uppercase">Our Vision</h4>
              <p className="text-xs text-gray-400 mt-1">To become the gold physical standard of elite performance equipment retail by 2028.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center relative">
          <div className="aspect-square w-full max-w-md bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 shadow-lg relative group">
            <img
              src="/images/gym_setup_high.jpg"
              alt="Bavidex Equipment Showcase"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
            />
            {/* Quick floating stat badge */}
            <div className="absolute top-4 right-4 bg-brand-red text-white p-4 rounded-2xl shadow-xl font-mono text-center">
              <div className="text-2xl font-extrabold leading-none">100%</div>
              <div className="text-[9px] uppercase tracking-wider mt-1 opacity-85">Authentic</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Block statistics */}
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1 text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-red font-mono">
                {s.value}
              </div>
              <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">The Evolution</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-dark uppercase tracking-tight">
            How We Forged Bavidex Fitness
          </h2>
          <div className="h-1.5 w-16 bg-brand-red mx-auto rounded-full" />
        </div>

        {/* Dynamic timeline items */}
        <div className="relative border-l-2 border-gray-200 max-w-3xl mx-auto text-left pl-6 sm:pl-10 space-y-12 py-4">
          
          {milestones.map((mil, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="relative space-y-1.5"
            >
              {/* Circular timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 bg-brand-red text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] font-mono shadow-sm border-4 border-white">
                ✓
              </div>
              
              <span className="text-brand-red font-mono text-xs font-extrabold tracking-wider bg-red-50 border border-red-100 px-2 py-0.5 rounded-lg inline-block">
                {mil.year}
              </span>
              <h4 className="font-heading font-extrabold text-base text-gray-950 uppercase leading-none mt-1">
                {mil.title}
              </h4>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-body max-w-2xl">
                {mil.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

    </div>
  );
}
