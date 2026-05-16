import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, Shield, BarChart3, HardHat, Ruler, 
  FileText, Activity, Construction, Settings, 
  ArrowRight, CheckCircle2 
} from 'lucide-react';
import { TechnicalImage } from '../components/TechnicalImage';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const services = [
  {
    id: 'projetos-estruturais',
    title: 'Projetos Estruturais',
    icon: Zap,
    desc: 'Desenvolvimento de projetos estruturais em concreto armado, aço e madeira com cálculo avançado e ART de responsabilidade técnica.',
    features: ['Concreto Armado e Protendido', 'Estruturas Metálicas', 'Laudo Estrutural']
  },
  {
    id: 'fundacoes-contencao',
    title: 'Fundações e Contenção',
    icon: Ruler,
    desc: 'Projetos de fundações rasas e profundas, muros de arrimo, cortinas estacadas e soluções de contenção de encostas.',
    features: ['Estacas Hélice e Raiz', 'Muros de Arrimo', 'Sondagem e Ensaios SPT']
  },
  {
    id: 'gerenciamento-obras',
    title: 'Gerenciamento de Obras',
    icon: BarChart3,
    desc: 'Planejamento, cronograma físico-financeiro, coordenação de equipes e controle de qualidade durante toda a execução da obra.',
    features: ['Cronograma MS Project', 'Controle de Custo (EVTE)', 'Relatórios de Progresso']
  },
  {
    id: 'edificacoes-comerciais',
    title: 'Edificações Comerciais',
    icon: Shield,
    desc: 'Construção de edifícios corporativos, galpões industriais, centros logísticos e condomínios empresariais.',
    features: ['Projetos Executivos', 'Memorial Descritivo', 'Compatibilização de Projetos']
  },
  {
    id: 'infraestrutura-urbana',
    title: 'Infraestrutura Urbana',
    icon: Construction,
    desc: 'Execução de obras de drenagem pluvial, pavimentação, saneamento básico e infraestrutura viária.',
    features: ['Drenagem Pluvial', 'Pavimentação Asfáltica', 'Redes de Saneamento']
  },
  {
    id: 'licenciamento-aprovacoes',
    title: 'Licenciamento e Aprovações',
    icon: FileText,
    desc: 'Suporte completo em aprovação de projetos nas prefeituras, corpo de bombeiros, CREA e demais órgãos competentes.',
    features: ['Alvará de Construção', 'Habite-se e AVCB', 'Regularização de Imóveis']
  },
  {
    id: 'seguranca-canteiro',
    title: 'Segurança em Canteiro',
    icon: HardHat,
    desc: 'Elaboração de PCMAT, NR-18 e gestão da segurança do trabalho em conformidade com todas as normas vigentes.',
    features: ['PCMAT e NR-18', 'Treinamentos de Segurança', 'DDS e Inspeções']
  },
  {
    id: 'eficiencia-construtiva',
    title: 'Eficiência Construtiva',
    icon: Settings,
    desc: 'Diagnóstico e implementação de melhorias para ganho de produtividade e redução de desperdícios no canteiro.',
    features: ['Lean Construction', 'KPIs de Obra', 'BIM e Coordenação 3D']
  },
  {
    id: 'fiscalizacao-tecnica',
    title: 'Fiscalização Técnica',
    icon: Activity,
    desc: 'Acompanhamento técnico especializado diretamente no canteiro, garantindo a execução fiel ao projeto.',
    features: ['Fiscalização de Obras', 'Controle Tecnológico', 'Ensaios de Materiais']
  }
];

export const Services: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header */}
      <section className="container-custom mb-12 md:mb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          <div>
            <div className="technical-label text-brand-mineral mb-8">CAPABILITIES // PORTFOLIO</div>
            <h1 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white">
              SERVIÇOS <br />
              <span className="text-white/20">DE OBRAS.</span>
            </h1>
          </div>
          <div className="hidden lg:block">
            <div className="aspect-video border border-white/10 p-2">
              <TechnicalImage 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=75&w=800&fm=webp" 
                alt="Obras de Construção" 
                className="w-full h-full opacity-40"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container-custom pb-40">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((service, i) => (
            <motion.div
              key={i}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 md:p-12 border border-white/5 flex flex-col justify-between group hover:bg-white/5 transition-colors duration-500 min-h-[auto] md:min-h-[400px] scroll-mt-32"
            >
              <div>
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-12 bg-white flex items-center justify-center text-black">
                    <service.icon size={24} />
                  </div>
                  <span className="technical-label text-brand-mineral">0{i + 1}</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-6 uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/40 leading-relaxed mb-8 font-light">
                  {service.desc}
                </p>
                <div className="space-y-3">
                  {service.features.map((feature, j) => (
                    <div key={j} className="technical-label text-white/60 flex items-center gap-3">
                      <div className="w-1 h-1 bg-brand-mineral" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              <button className="mt-12 technical-label text-white group-hover:text-brand-mineral transition-colors flex items-center gap-4">
                [ SOLICITAR PROPOSTA ] <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
