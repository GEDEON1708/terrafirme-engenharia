import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle2, Globe2, Building2 } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const partners = [
  { name: 'Cyrela Brazil Realty', type: 'Incorporadora Nacional', logo: 'C' },
  { name: 'Construtora OAS', type: 'Obras de Grande Porte', logo: 'O' },
  { name: 'MRV Engenharia', type: 'Construtora Residencial', logo: 'M' },
  { name: 'Odebrecht Engenharia', type: 'Infraestrutura Global', logo: 'O' },
  { name: 'WTorre Construções', type: 'Edifícios Corporativos', logo: 'W' },
  { name: 'EzTec Incorporadora', type: 'Alto Padrão SP', logo: 'E' },
  { name: 'Tegra Incorporadora', type: 'Res. e Comercial', logo: 'T' },
  { name: 'JHSF Participações', type: 'Empreendimentos Premium', logo: 'J' },
];

export const Partners: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header Section */}
      <section className="container-custom mb-32">
        <div className="technical-label text-brand-mineral mb-8">MARKET // VALIDATION</div>
        <h1 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white">
          PARCEIROS <br />
          <span className="text-white/20">ESTRATÉGICOS.</span>
        </h1>
      </section>

      {/* Partners Grid */}
      <section className="container-custom pb-16 md:pb-40">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group p-4 sm:p-8 md:p-12 border border-white/5 hover:bg-white/5 transition-colors duration-500 text-center flex flex-col items-center justify-center aspect-square"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 bg-white/5 flex items-center justify-center text-xl sm:text-2xl md:text-4xl font-display font-bold text-white/20 group-hover:bg-white group-hover:text-black transition-all duration-500 mb-3 md:mb-8">
                {partner.logo}
              </div>
              <h4 className="font-display font-bold text-white text-xs sm:text-sm md:text-base mb-1 md:mb-2 uppercase tracking-tight">{partner.name}</h4>
              <p className="technical-label text-brand-mineral opacity-60">{partner.type}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials & Certifications */}
      <section className="bg-white py-16 md:py-40">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-32 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="technical-label text-black/40 mb-8">SOCIAL // PROOF</div>
              <h2 className="text-display text-3xl md:text-5xl text-black uppercase leading-tight mb-8 md:mb-16">
                O QUE DIZEM <br /> NOSSOS PARCEIROS.
              </h2>
              <div className="space-y-16">
                {[
                  {
                    quote: "A TerraFirme é nossa parceira técnica em gerenciamento de obras há mais de 6 anos. A precisão do planejamento e o controle de qualidade em canteiro são diferenciais fundamentais.",
                    author: "ENG. RICARDO SANTOS",
                    role: "DIRETOR TÉCNICO | CYRELA"
                  },
                  {
                    quote: "O suporte da TerraFirme no projeto executivo e na fiscalização do nosso empreendimento foi impecável. Entregaram com qualidade, dentro do prazo e com absoluta segurança.",
                    author: "DRA. MARINA LOPES",
                    role: "DIRETORA DE OBRAS | EZTEC"
                  }
                ].map((testimonial, i) => (
                  <div key={i} className="relative pl-12 border-l border-black/10">
                    <p className="text-2xl italic text-black/60 mb-8 leading-relaxed font-light">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <div className="font-display font-bold text-black uppercase tracking-tight">{testimonial.author}</div>
                      <div className="technical-label text-black/40">{testimonial.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="border border-black/10 p-8 md:p-16"
            >
              <div className="technical-label text-black/40 mb-12 uppercase">CERTIFICAÇÕES TÉCNICAS</div>
              <div className="space-y-12">
                {[
                  { title: 'ISO 9001:2015', desc: 'Gestão de Qualidade em Processos Construtivos.', icon: CheckCircle2 },
                  { title: 'ISO 14001', desc: 'Compromisso com a Gestão Ambiental em Canteiro.', icon: Globe2 },
                  { title: 'ISO 45001', desc: 'Saúde e Segurança Ocupacional — NR-18 Completo.', icon: Shield },
                  { title: 'CREA-SP', desc: 'Regularidade e Responsabilidade Técnica Plena.', icon: Award },
                ].map((cert, i) => (
                  <div key={i} className="flex items-start gap-8">
                    <div className="w-12 h-12 bg-black flex items-center justify-center text-white shrink-0">
                      <cert.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-black uppercase tracking-tight mb-2">{cert.title}</h4>
                      <p className="technical-label text-black/40 leading-relaxed">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
