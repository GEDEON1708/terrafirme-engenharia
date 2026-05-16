import React from 'react';
import { motion } from 'framer-motion';

export const WhatsAppButton: React.FC = () => {
  const handleClick = () => {
    const message = encodeURIComponent('Olá, gostaria de falar com um especialista em soluções para mineração.');
    window.open(`https://wa.me/553134567890?text=${message}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/20 flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
        alt="WhatsApp" 
        className="w-8 h-8"
        referrerPolicy="no-referrer"
      />
      <span className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-none text-[10px] font-mono uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl border border-black/5">
        Falar com Especialista
      </span>
    </motion.button>
  );
};
