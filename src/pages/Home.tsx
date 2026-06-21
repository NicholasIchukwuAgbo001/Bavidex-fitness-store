import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { ArrowRight, Trophy, Truck, ShieldCheck, HeartHandshake, Phone, ArrowUpRight, Play, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
}

export default function Home({ onOpenCart, onOpenAdvisor }: HomeProps) {
  const navigate = useNavigate();
  const { cart } = useApp();

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  // Statistics
  const statistics = [
    { title: 'Customer Base', count: '12,000+', subtitle: 'Nigerian Athletes Powered' },
    { title: 'Quality Warranty', count: '3 Years', subtitle: 'On Heavy Machineries' },
    { title: 'National Coverage', count: '36 States', subtitle: 'Prompt Delivery Network' },
    { title: 'Customer Support', count: '24/7', subtitle: 'Phone & WhatsApp Hotline' }
  ];

  // Benefits
  const benefits = [
    {
      icon: <Trophy className="w-8 h-8 text-brand-red" />,
      title: 'Premium Build Quality',
      desc: 'Selected commercial structural steel and joints that guarantee lifetimes of extreme performance loads.'
    },
    {
      icon: <Truck className="w-8 h-8 text-brand-red" />,
      title: 'Nationwide Safe Delivery',
      desc: 'We safely deliver and professionally build/assemble your machines in Abuja, Lagos, Port Harcourt, and beyond.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-red" />,
      title: 'Durable Service Warranties',
      desc: 'Every dynamic treadmill, bike, or strength cage includes direct replacement policies.'
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-brand-red" />,
      title: 'High After-Sales Premium Support',
      desc: 'Get rapid expert repairs and tuning guidance by certified fitness technicians.'
    }
  ];

  // Simulated TikTok/Instagram reels from Bavidex store pictures
  const socialFeed = [
    {
      id: 'soc-1',
      title: 'Dual Foldable Walking Pad Pro testing',
      views: '61K views',
      image: '/images/walking_pad_main.jpg',
      tag: '🔥 Pinned'
    },
    {
      id: 'soc-2',
      title: 'Power Cage / Multi Gym cable setup',
      views: '4.1K views',
      image: '/images/gym_setup_high.jpg',
      tag: '⭐ Hot'
    },
    {
      id: 'soc-3',
      title: 'New Treadmill BVX-TD-900 unboxing',
      views: '28.9K views',
      image: '/images/treadmill_main.jpg',
      tag: '🔥 Pinned'
    },
    {
      id: 'soc-4',
      title: 'Lifting Session using adjustable bench',
      views: '1,260 views',
      image: '/images/weight_bench_adj.jpg',
      tag: 'Active Client'
    },
    {
      id: 'soc-5',
      title: 'Dial adjustable dumbbells space savings',
      views: '1,038 views',
      image: '/images/dumbbells_adjustable.jpg',
      tag: 'Restocked'
    },
    {
      id: 'soc-6',
      title: 'Bavidex Elite Client Gym complete setup',
      views: '523 views',
      image: '/images/strength_training.jpg',
      tag: 'Customer Gym'
    }
  ];

  // Testimonials
  const testimonials = [
    {
      id: 't-1',
      name: 'Prince Obi',
      role: 'Commercial Gym Owner, Ikeja',
      rating: 5,
      avatar: '/images/avatar_emeka.jpg',
      comment: 'Bavidex delivers exactly what they promise. Our multi-gym stations are being used daily by hundreds of customers. Structural and cabling rigidity is world-class. Recommended over imported generic brands!'
    },
    {
      id: 't-2',
      name: 'Chioma Nkechi',
      role: 'Private Residence, Abuja',
      rating: 5,
      avatar: '/images/avatar_toyin.jpg',
      comment: 'I ordered the Ultra-space Walk Pad and Dial-Dumbbells for my home office. It is incredibly convenient. The delivery team was professional, taking care of setup inside my apartment safely.'
    },
    {
      id: 't-3',
      name: 'Colonel Yusuf Hassan',
      role: 'Military Fitness Center, Kaduna',
      rating: 5,
      avatar: '/images/avatar_tunde.jpg',
      comment: 'The commercial treadmill pro we bought withstands intense daily workouts with ease. 4.5HP motor runs quietly and does not overheat at high speed.'
    }
  ];

  return (
    <div className="space-y-20 pb-16 overflow-hidden">
      
      {/* 1. Hero banner section with staggering animations */}
      <section
        id="hero-section"
        className="relative bg-zinc-950 text-white pt-24 pb-32 px-4 sm:px-6 lg:px-8 flex items-center min-h-[85vh] overflow-hidden select-none"
      >
        {/* Background photo with overlay gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/gym_setup_high.jpg"
            alt="Bavidex Gym Facility Background"
            className="w-full h-full object-cover opacity-25 scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <span className="text-brand-red font-mono text-xs font-extrabold tracking-[6px] uppercase flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-red animate-ping" />
              Luxury Fitness Engineering
            </span>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none uppercase">
              Build Your <span className="text-brand-red text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">Dream Gym</span> With Premium Equipment
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Discover high-performance gym machines, heavy-duty cages, and modular fitness accessories custom-engineered for residential garages, private estates, and elite training facilities. Real quality. Safe delivery.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/shop"
                className="bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold px-8 py-4 rounded-xl transition-all shadow-lg shadow-brand-red/20 flex items-center gap-2 text-sm uppercase tracking-wider cursor-pointer"
              >
                Shop Products <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/2348162956215"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent hover:bg-white/10 text-white border border-white/20 hover:border-white font-heading font-bold px-8 py-4 rounded-xl transition-all flex items-center gap-2.5 text-sm cursor-pointer"
              >
                <Phone className="w-4.5 h-4.5 text-green-400 animate-pulse" /> Chat WhatsApp
              </a>
            </div>

            {/* Float statistic metrics in hero */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-zinc-900">
              {statistics.slice(0, 4).map((s, idx) => (
                <div key={idx}>
                  <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">{s.count}</div>
                  <div className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase mt-1">{s.title}</div>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Right Floating Machinery showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 hidden lg:flex items-center justify-center relative select-none"
          >
            <div className="w-full max-w-sm aspect-square bg-gradient-to-br from-brand-red/20 to-zinc-900 rounded-3xl border border-zinc-800 p-8 flex items-center justify-center animate-float relative overflow-hidden group">
              
              {/* Highlight flare circle */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-red/10 rounded-full blur-3xl group-hover:bg-brand-red/20 transition-all duration-700" />
              
              <img
                src="/images/gym_setup_high.jpg"
                alt="Highlight Machinery"
                className="w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105"
              />

              {/* Float helper absolute widget */}
              <div className="absolute bottom-5 left-5 right-5 bg-zinc-900/90 border border-zinc-800 backdrop-blur-md rounded-xl p-3 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-extrabold text-xs text-white">Commercial Pro Series</h4>
                  <p className="text-[9px] text-brand-red font-mono font-bold">₦850,000</p>
                </div>
                <button
                  onClick={() => navigate('/shop')}
                  className="p-2 bg-brand-red rounded-lg text-white hover:scale-110 active:scale-95 transition-all text-xs cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. Featured Categories Grid with Scroll Entrance */}
      <motion.section
        id="categories-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center space-y-3 mb-12">
          <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Target Training</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-none uppercase">
            Browse Fitness Categories
          </h2>
          <div className="h-1.5 w-16 bg-brand-red mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.filter((c) => c.id !== 'all').map((c, idx) => {
            // Match custom backgrounds for categories
            let bgImg = '/images/strength_training.jpg';
            if (c.id === 'treadmills') bgImg = '/images/treadmill_main.jpg';
            if (c.id === 'bikes') bgImg = '/images/spin_bike_pro.jpg';
            if (c.id === 'dumbbells') bgImg = '/images/dumbbells_adjustable.jpg';
            if (c.id === 'benches') bgImg = '/images/weight_bench_adj.jpg';

            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Link
                  to={`/shop?category=${c.id}`}
                  className="group relative h-40 xl:h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 block transition-all"
                >
                  <img
                    src={bgImg}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity group-hover:opacity-90" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                    <h4 className="font-heading font-extrabold text-sm sm:text-base tracking-tight uppercase leading-none">
                      {c.name}
                    </h4>
                    <span className="text-[10px] font-mono font-bold opacity-75 inline-block bg-brand-red/80 px-2 py-0.5 rounded-full">
                      Explore Lineup
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 3. Best Sellers Carousel/Grid */}
      <motion.section
        id="bestsellers-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4 border-b border-gray-100 pb-5 mb-10">
          <div>
            <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Popular selection</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-dark tracking-tight uppercase mt-1">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop?filter=bestsellers"
            className="text-sm font-heading font-bold text-brand-red hover:text-brand-dark flex items-center gap-1.5 transition-colors group cursor-pointer"
          >
            See All Bestsellers <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.slice(0, 4).map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProductCard product={p} onOpenCart={onOpenCart} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. Why Choose Bavidex */}
      <section id="whycheck-section" className="bg-gradient-to-b from-brand-light to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Unmatched Excellence</span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight uppercase">
              Why Professionals Choose Bavidex
            </h2>
            <p className="text-sm text-gray-500 max-w-xl mx-auto font-body">
              For home garages, premium clinics, and luxury commercial centers, Bavidex is the ultimate standard for durable strength and cardio workout machines in Nigeria.
            </p>
            <div className="h-1.5 w-16 bg-brand-red mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4 hover:shadow-md transition-shadow text-left"
              >
                <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center">
                  {b.icon}
                </div>
                <h3 className="font-heading font-extrabold text-base text-gray-900">
                  {b.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-body">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. New Arrivals Grid */}
      <motion.section
        id="new-arrivals-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row items-baseline justify-between gap-4 border-b border-gray-100 pb-5 mb-10">
          <div>
            <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Freshly restocked</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-dark tracking-tight uppercase mt-1">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?filter=newarrivals"
            className="text-sm font-heading font-bold text-brand-red hover:text-brand-dark flex items-center gap-1.5 transition-colors group cursor-pointer"
          >
            Review New Gear <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.slice(0, 4).map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProductCard product={p} onOpenCart={onOpenCart} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 6. Testimonials Autoplay/Scroll Panel */}
      <motion.section
        id="testimonials-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center space-y-3 mb-12">
          <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Athletic trust</span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight uppercase">
            Testimonials From Bavidex Athletes
          </h2>
          <div className="h-1.5 w-16 bg-brand-red mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col justify-between space-y-6 text-left hover:shadow-md transition-shadow group"
            >
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-body">
                  "{t.comment}"
                </p>
              </div>

              {/* Profile citation */}
              <div className="flex items-center gap-3.5 border-t border-gray-200/60 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 object-cover rounded-full border-2 border-brand-red group-hover:scale-105 transition-transform"
                />
                <div>
                  <h4 className="font-heading font-bold text-xs text-gray-900 leading-none">
                    {t.name}
                  </h4>
                  <span className="text-[10px] text-gray-400 leading-none block mt-1">
                    {t.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 7. Social Media Gallery (Simulated TikTok/Instagram Grid based on user uploaded picture context!) */}
      <motion.section
        id="social-gallery-section"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-zinc-50 py-12 rounded-3xl border border-gray-100"
      >
        <div className="text-center space-y-3 mb-10">
          <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase flex items-center justify-center gap-2">
            🎵 Watch on Socials
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-dark uppercase tracking-tight">
            Follow @bavidex.fitness.store
          </h2>
          <p className="text-xs text-gray-400 font-mono tracking-wider">
            829 Followers • 5,337 Likes • Real Nigerian gym updates loaded in real-time
          </p>
          <div className="h-1 w-12 bg-zinc-800 mx-auto rounded-full" />
        </div>

        {/* Masonry-Style Social Grid matching uploaded images */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {socialFeed.map((post, idx) => (
            <motion.a
              key={post.id}
              href="https://www.tiktok.com/@bavidex.fitness.store"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative aspect-2/3 max-w-sm rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 block transition-all select-none"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-90" />
              
              {/* Overlay elements */}
              <span className="absolute top-2.5 left-2.5 bg-brand-red text-white text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded shadow-xs">
                {post.tag}
              </span>

              <span className="absolute top-2.5 right-2.5 text-white/80 text-[10px] font-mono flex items-center gap-1 bg-black/40 px-1.5 py-0.5 rounded">
                👁️ {post.views}
              </span>

              {/* Central Play action indicator on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="p-3 bg-white/20 backdrop-blur-md text-white rounded-full border border-white/40 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Play className="w-4 h-4 fill-white" />
                </div>
              </div>

              {/* Title description at base */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                <p className="text-[11px] font-heading font-extrabold text-white leading-tight line-clamp-2">
                  {post.title}
                </p>
                <span className="text-[9px] font-mono text-zinc-400 mt-1 block">
                  @bavidex.fitness.store
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* 8. Conversion Call-To-Action (CTA) */}
      <motion.section
        id="cta-section"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 select-none"
      >
        <div className="bg-gradient-to-r from-brand-dark to-zinc-900 rounded-3xl p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-zinc-800">
          {/* Gym gear background visual decoration */}
          <div className="absolute inset-0 z-0 opacity-10">
            <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,100 C30,40 70,60 100,0 L100,100 Z" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="bg-brand-red text-white font-mono text-xs font-extrabold px-3 py-1.5 rounded-full tracking-widest uppercase inline-block">
              Free setup assistance
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-white leading-tight">
              Ready To Construct Your Ultimate Dream Gym?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Consult with our Bavidex design staff on WhatsApp to sketch, select, and safely deliver custom power racks or automated cardiographs to your state. Complete satisfaction guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 text-sm uppercase tracking-wider font-heading font-extrabold">
              <Link
                to="/shop"
                className="bg-white hover:bg-brand-red text-brand-dark hover:text-white px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-black/20 cursor-pointer"
              >
                Shop All Equipment
              </Link>
              <a
                href="https://wa.me/2348162956215"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-red hover:bg-brand-crimson text-white px-8 py-3.5 rounded-xl transition-all block cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
