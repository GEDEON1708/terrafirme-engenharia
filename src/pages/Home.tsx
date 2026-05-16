import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, BarChart3, Users, Award, CheckCircle2, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TechnicalImage } from '../components/TechnicalImage';
import { Counter } from '../components/Counter';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden border-b border-white/5 pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <TechnicalImage 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=75&w=1600&fm=webp" 
            alt="Obra de Construção Civil" 
            className="w-full h-full opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-obsidian via-brand-obsidian/60 to-transparent" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-display text-white text-5xl sm:text-7xl md:text-8xl lg:text-[8vw] xl:text-9xl mb-12 leading-[0.9]"
            >
              SOLIDEZ <br />
              <span className="text-white/20">ESTRUTURAL.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 text-lg md:text-2xl max-w-2xl mb-16 leading-relaxed font-light"
            >
              Engenharia civil de alto padrão para construção, reforma e infraestrutura.
              Transformamos projetos em obras com precisão, segurança e pontualidade.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-6"
            >
              <Link to="/contato" className="btn-primary">
                SOLICITAR ORÇAMENTO <ArrowRight size={16} />
              </Link>
              <Link to="/projetos" className="btn-outline">
                VER PORTFÓLIO
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Side Rail Text */}
        <div className="absolute left-12 bottom-12 hidden md:block">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="technical-label text-brand-mineral flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-brand-mineral" />
            FUNDADA EM 2011 // EXCELÊNCIA EM OBRAS
          </motion.div>
        </div>

        <div className="absolute right-12 bottom-12 hidden xl:block">
          <div className="technical-label origin-right rotate-90 translate-x-full">
            LAT: -23.5505 // LONG: -46.6333 // SP_BRAZIL
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="border-b border-white/5">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'PROJETOS ATIVOS', value: 169, unit: 'UN' },
            { label: 'ÁREA DE ATUAÇÃO', value: 8, unit: 'EST' },
            { label: 'CONFORMIDADE', value: 100, unit: '%' },
            { label: 'EXPERIÊNCIA', value: 15, unit: 'ANOS' },
          ].map((stat, i) => (
            <div key={i} className="p-4 sm:p-8 md:p-12 border-r border-white/5 group hover:bg-white/5 transition-colors duration-500">
              <div className="technical-label mb-4 md:mb-8">{stat.label}</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tighter">
                  <Counter value={stat.value} />
                </span>
                <span className="technical-label text-brand-mineral">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10 md:mb-32">
          <div className="max-w-2xl">
            <div className="technical-label text-brand-mineral mb-6">CORE CAPABILITIES</div>
            <h2 className="text-display text-5xl md:text-7xl text-white">
              ENGENHARIA <br />
              <span className="text-white/20">CIVIL.</span>
            </h2>
          </div>
          <Link to="/servicos" className="technical-label text-white hover:text-brand-mineral transition-colors">
            [ VER TODOS OS SERVIÇOS ]
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-1">
          {[
            { title: 'FUNDAÇÕES', code: 'FND-01', desc: 'Projetos de fundações rasas e profundas com cálculo estrutural e controle tecnológico rigoroso.' },
            { title: 'EDIFICAÇÕES', code: 'EDI-02', desc: 'Construção de edifícios comerciais, industriais e residenciais com engenharia de alto padrão.' },
            { title: 'INFRAESTRUTURA', code: 'INF-03', desc: 'Obras de pavimentação, saneamento, drenagem urbana e infraestrutura viária.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              className="p-6 md:p-12 border border-white/5 flex flex-col min-h-[260px] md:min-h-[380px] justify-between group"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-display font-bold text-white">{item.title}</h3>
                <span className="technical-label text-brand-mineral">{item.code}</span>
              </div>
              <div>
                <p className="text-white/40 mb-8 leading-relaxed">
                  {item.desc}
                </p>
                <div className="w-0 group-hover:w-full h-[1px] bg-brand-mineral transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Project */}
      <section className="bg-brand-slate py-16 md:py-40">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-24 items-center">
            <div className="relative aspect-square overflow-hidden">
              <TechnicalImage 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=75&w=1200&fm=webp" 
                alt="Obra em Andamento" 
                className="w-full h-full transition-all duration-1000"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-white/10 m-8 pointer-events-none" />
            </div>
            <div>
              <div className="technical-label text-brand-mineral mb-8">FEATURED CASE // 2024</div>
              <h2 className="text-display text-5xl md:text-7xl text-white mb-12">
                EDIFÍCIO <br />
                <span className="text-white/20">VOLARE.</span>
              </h2>
              <p className="text-white/60 text-xl mb-12 leading-relaxed font-light">
                Construção completa de edifício comercial de 18 pavimentos em São Paulo. 
                Estrutura em concreto armado de alto desempenho com prazo 22% abaixo do previsto.
              </p>
              <Link to="/projetos" className="btn-primary">
                DETALHES DO PROJETO <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-40 text-center border-t border-white/5">
        <div className="container-custom">
          <div className="technical-label mb-12">READY TO DEPLOY</div>
          <h2 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white mb-12 md:mb-20">
            SOLICITE UM <br />
            <span className="text-brand-mineral">ORÇAMENTO.</span>
          </h2>
          <Link to="/contato" className="btn-primary mx-auto w-fit px-20 py-8 text-lg">
            FALAR COM ENGENHARIA
          </Link>
        </div>
      </section>
    </motion.div>
  );
};
