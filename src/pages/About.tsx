import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Eye, Award, CheckCircle2, Users2, Building2, Globe2 } from 'lucide-react';
import { TechnicalImage } from '../components/TechnicalImage';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export const About: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header Section */}
      <section className="container-custom mb-32">
        <div className="technical-label text-brand-mineral mb-8">CORPORATE // IDENTITY</div>
        <h1 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white">
          SOBRE A <br />
          <span className="text-white/20">TERRAFIRME.</span>
        </h1>
      </section>

      {/* History & Positioning */}
      <section className="container-custom pb-16 md:pb-40">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <h2 className="text-4xl font-display font-bold text-white uppercase tracking-tight">
                EXCELÊNCIA TÉCNICA EM <br /> OBRAS COMPLETAS.
              </h2>
              <p className="text-white/40 text-xl leading-relaxed font-light">
                Fundada em São Paulo, no epicentro do mercado da construção civil brasileira, a TerraFirme nasceu da união de engenheiros sêniores com o desejo de elevar o padrão de obras no Brasil.
              </p>
              <p className="text-white/40 text-xl leading-relaxed font-light">
                Hoje, somos reconhecidos pela nossa capacidade de entrega em projetos críticos, 
                atuando desde o planejamento estrutural até a entrega completa da obra.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-1 border-t border-white/10 pt-12">
              <div className="p-8 border border-white/5">
                <div className="text-4xl font-display font-bold text-brand-mineral mb-2">+15 ANOS</div>
                <div className="technical-label text-white/40 uppercase">DE MERCADO</div>
              </div>
              <div className="p-8 border border-white/5">
                <div className="text-4xl font-display font-bold text-brand-mineral mb-2">NACIONAL</div>
                <div className="technical-label text-white/40 uppercase">ATUAÇÃO</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] border border-white/10 p-4">
              <TechnicalImage 
                src="https://images.unsplash.com/photo-1590725140246-20acddc1ec6d?auto=format&fit=crop&q=75&w=800&fm=webp" 
                alt="Engenheiros em Obra" 
                className="w-full h-full opacity-60 hover:opacity-100 transition-all duration-700"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 bg-white p-12 hidden xl:block max-w-xs">
              <Shield className="text-black mb-6" size={40} />
              <h4 className="font-display font-bold text-black text-xl mb-4 uppercase tracking-tight">SEGURANÇA EM OBRA</h4>
              <p className="technical-label text-black/60">Nossa metodologia é pautada na gestão rigorosa de NR-18 e segurança do trabalho em canteiro.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-white py-16 md:py-40">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-1">
            {[
              {
                title: 'MISSÃO',
                desc: 'Prover soluções de engenharia civil de alto valor agregado, entregando obras com qualidade, segurança e prazo dentro do acordado.',
                icon: Target
              },
              {
                title: 'VISÃO',
                desc: 'Ser a construtora de referência no Brasil em engenharia civil sustentável e gestão eficiente de obras de grande porte.',
                icon: Eye
              },
              {
                title: 'VALORES',
                desc: 'Ética inegociável, excelência técnica, inovação contínua e respeito às pessoas e ao meio ambiente.',
                icon: Award
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 md:p-16 border border-black/5 hover:bg-black/5 transition-colors duration-500"
              >
                <div className="w-12 h-12 bg-black flex items-center justify-center text-white mb-12">
                  <item.icon size={24} />
                </div>
                <h3 className="text-2xl font-display font-bold text-black mb-8 uppercase tracking-tight">{item.title}</h3>
                <p className="text-black/60 leading-relaxed text-lg font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-brand-obsidian py-16 md:py-40">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 md:mb-32">
            <div className="technical-label text-brand-mineral mb-8">COMPLIANCE // QUALITY</div>
            <h2 className="text-display text-5xl text-white uppercase leading-tight">
              NOSSOS <br /> COMPROMISSOS.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-1">
            {[
              { title: 'NORMAS ABNT', icon: Building2, desc: 'Adesão total às normas técnicas ABNT NBR para projetos e execução de obras.' },
              { title: 'SUSTENTABILIDADE', icon: Globe2, desc: 'Obras focadas em redução de impacto ambiental e construção sustentável.' },
              { title: 'EQUIPE DE ELITE', icon: Users2, desc: 'Corpo técnico composto por engenheiros, arquitetos e mestres de obras especializados.' },
              { title: 'QUALIDADE', icon: CheckCircle2, desc: 'Processos certificados, controle tecnológico e auditoria constante em canteiro.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 md:p-12 border border-white/5"
              >
                <div className="w-10 h-10 bg-white/10 flex items-center justify-center text-brand-mineral mb-8">
                  <item.icon size={20} />
                </div>
                <h4 className="font-display font-bold text-xl text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                <p className="technical-label text-white/40 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
