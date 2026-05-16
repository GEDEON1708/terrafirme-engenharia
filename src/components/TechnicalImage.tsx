import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechnicalImageProps {
  src: string;
  alt: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  loading?: "lazy" | "eager";
}

export const TechnicalImage: React.FC<TechnicalImageProps> = ({ 
  src, 
  alt, 
  className = "", 
  referrerPolicy = "no-referrer",
  loading = "lazy"
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-white/5 ${className}`}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-brand-obsidian border border-white/10"
          >
            <div className="technical-label text-brand-mineral animate-pulse mb-4">
              [ LOADING_DATA ]
            </div>
            <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-brand-mineral"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            </div>
            <div className="mt-4 technical-label text-[8px] text-white/20 tracking-[0.2em]">
              ESTABLISHING_SECURE_CONNECTION...
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
        onLoad={() => setIsLoaded(true)}
        referrerPolicy={referrerPolicy}
        loading={loading}
        decoding="async"
      />
    </div>
  );
};
