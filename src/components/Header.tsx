import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Serviços', path: '/servicos' },
  { name: 'Soluções', path: '/solucoes' },
  { name: 'Projetos', path: '/projetos' },
  { name: 'Parceiros', path: '/parceiros' },
  { name: 'Contato', path: '/contato' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-black/90 backdrop-blur-2xl border-b border-white/5 py-3' : 'bg-transparent py-6'
      )}
    >
      <div className="container-custom flex items-center justify-between gap-8">
        <div className="flex items-center mr-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-8 h-8 bg-white flex items-center justify-center text-black font-bold text-lg">
              T
            </div>
            <span className="text-lg md:text-xl font-display font-bold tracking-tighter text-white">
              TERRA<span className="text-white/40">FIRME</span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'technical-label transition-all hover:text-brand-mineral',
                location.pathname === link.path ? 'text-brand-mineral' : 'text-white/40'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <Link
            to="/contato"
            className="hidden md:block technical-label text-white hover:text-brand-mineral transition-colors"
          >
            [ SOLICITAR ORÇAMENTO ]
          </Link>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 glass rounded-3xl overflow-hidden lg:hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'flex items-center justify-between p-4 rounded-2xl transition-colors',
                    location.pathname === link.path
                      ? 'bg-brand-copper text-white'
                      : 'hover:bg-black/5 dark:hover:bg-white/5 dark:text-white'
                  )}
                >
                  <span className="font-medium">{link.name}</span>
                  <ChevronRight size={18} opacity={0.5} />
                </Link>
              ))}
              <Link
                to="/contato"
                className="mt-4 bg-brand-copper text-white p-4 rounded-2xl text-center font-bold shadow-lg shadow-brand-copper/20"
              >
                Solicitar Orçamento
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
