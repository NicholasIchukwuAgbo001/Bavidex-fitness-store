import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

interface FlyerItemProps {
  flyer: any;
  key?: React.Key;
}

function FlyerItem({ flyer }: FlyerItemProps) {
  const [target, setTarget] = useState({ x: window.innerWidth - 60, y: 70 });

  useEffect(() => {
    const updateTarget = () => {
      const cartBtn = document.getElementById('open-cart-btn');
      if (cartBtn) {
        const rect = cartBtn.getBoundingClientRect();
        // Target is relative to viewport (fixed positioned)
        setTarget({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
    };
    
    // Immediate query
    updateTarget();
    
    // Backup poll in case position is adjusting on scroll
    const interval = setInterval(updateTarget, 200);
    window.addEventListener('resize', updateTarget);
    window.addEventListener('scroll', updateTarget);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('scroll', updateTarget);
    };
  }, []);

  return (
    <motion.div
      initial={{
        position: 'fixed',
        left: flyer.startX,
        top: flyer.startY,
        x: '-50%',
        y: '-50%',
        scale: 0.1,
        opacity: 0,
        rotate: 0,
        zIndex: 99999,
      }}
      animate={{
        left: [flyer.startX, flyer.startX - 50, flyer.startX - 90, target.x],
        top: [flyer.startY, flyer.startY - 150, flyer.startY - 180, target.y],
        scale: [0.1, 1.4, 1.1, 0.1],
        opacity: [0, 1, 1, 0.9],
        rotate: [0, 120, 240, 720],
      }}
      exit={{
        opacity: 0,
        scale: 0,
        transition: { duration: 0.15 }
      }}
      transition={{
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1], // Custom custom high responsive cubic-bezier
      }}
      className="pointer-events-none select-none"
    >
      {/* Outer spinning aura with flame accent */}
      <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-brand-red to-amber-500 p-1 shadow-[0_0_25px_#D90429] flex items-center justify-center">
        {/* Glowing inner shadow */}
        <div className="w-full h-full rounded-full overflow-hidden bg-white border-2 border-brand-dark flex items-center justify-center p-0.5 relative">
          <img
            src={flyer.imageUrl}
            alt="Flying Item"
            className="w-full h-full rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Flame sparks and ring trails */}
        <div className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-45 pointer-events-none" />
        <div className="absolute inset-0.5 rounded-full border border-amber-400 animate-pulse opacity-45 pointer-events-none" />
      </div>
    </motion.div>
  );
}

export default function FlyerOverlay() {
  const { flyers } = useApp();

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
      <AnimatePresence>
        {flyers.map((flyer) => (
          <FlyerItem key={flyer.id} flyer={flyer} />
        ))}
      </AnimatePresence>
    </div>
  );
}
