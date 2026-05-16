import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, FileCheck, Search, Construction, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TechnicalImage } from '../components/TechnicalImage';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const solutions = [
  {
    title: 'Construtoras em Expansão',
    icon: TrendingUp,
    context: 'Crescimento e Capacidade',
    desc: 'Suporte completo em engenharia para novas obras ou expansão de empreendimentos existentes, desde o projeto executivo até a entrega final.',
    benefits: ['Planejamento de Obras', 'Otimização de CAPEX', 'Cronograma Físico-Financeiro']
  },
  {
    title: 'Ganho de Produtividade',
    icon: Activity,
    context: 'Eficiência e Desempenho',
    desc: 'Diagnóstico de canteiro e implementação de melhorias técnicas para maximizar o aproveitamento de recursos e reduzir o custo por m².',
    benefits: ['Redução de Desperdício', 'Lean Construction', 'Otimização de Equipes']
  },
  {
    title: 'Aprovações e Regularização',
    icon: FileCheck,
    context: 'Segurança Jurídica',
    desc: 'Garantia de que sua obra atenda a todas as exigências das prefeituras, CREA, corpo de bombeiros e órgãos ambientais.',
    benefits: ['Alvará e Habite-se', 'Regularização Predial', 'AVCB e CLCB']
  },
  {
    title: 'Controle Tecnológico',
    icon: Search,
    context: 'Qualidade e Rastreabilidade',
    desc: 'Soluções avançadas de controle tecnológico de materiais e serviços para garantir a qualidade estrutural da obra.',
    benefits: ['Ensaios de Concreto', 'Controle de Compactação', 'Relatórios Técnicos']
  },
  {
    title: 'Obras de Alto Risco',
    icon: Construction,
    context: 'Engenharia Especializada',
    desc: 'Engenharia especializada para obras em altura, contenções complexas, demolições e estruturas de grande porte.',
    benefits: ['Gestão NR-18/35', 'Plano de Segurança', 'Laudos Estruturais']
  },
  {
    title: 'Gestão de Risco na Construção',
    icon: ShieldCheck,
    context: 'Segurança Operacional',
    desc: 'Identificação e mitigação de riscos técnicos que podem comprometer o prazo, custo ou a segurança das pessoas na obra.',
    benefits: ['Análise de Riscos', 'Treinamentos Técnicos', 'Cultura de Segurança']
  }
];

export const Solutions: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header Section */}
      <section className="container-custom mb-12 md:mb-32">
        <h1 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white">
          SOLUÇÕES <br />
          <span className="text-white/20">ESTRATÉGICAS.</span>
        </h1>
      </section>

      {/* Solutions Grid */}
      <section className="container-custom pb-16 md:pb-40">
        <div className="grid lg:grid-cols-2 gap-1">
          {solutions.map((solution, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col md:flex-row gap-6 md:gap-12 p-6 md:p-16 border border-white/5 hover:bg-white/5 transition-colors duration-500"
            >
              <div className="w-16 h-16 shrink-0 bg-white flex items-center justify-center text-black">
                <solution.icon size={32} />
              </div>
              
              <div className="flex-grow">
                <div className="technical-label text-brand-mineral mb-4">{solution.context}</div>
                <h3 className="text-3xl font-display font-bold text-white mb-6 uppercase tracking-tight">{solution.title}</h3>
                <p className="text-white/40 text-lg leading-relaxed mb-10 font-light">
                  {solution.desc}
                </p>
                
                <div className="flex flex-wrap gap-4 mb-12">
                  {solution.benefits.map((benefit, j) => (
                    <span key={j} className="technical-label text-[10px] text-white/60 border border-white/10 px-4 py-2">
                      {benefit}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contato"
                  className="technical-label text-white group-hover:text-brand-mineral transition-colors flex items-center gap-4"
                >
                  [ CONSULTORIA TÉCNICA ] <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-white py-16 md:py-40">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-32 items-center">
            <div>
              <div className="technical-label text-black/40 mb-8">PARTNERSHIP // VALUE</div>
              <h2 className="text-display text-5xl text-black uppercase leading-tight mb-12">
                POR QUE A <br /> TERRAFIRME?
              </h2>
              <p className="text-black/60 text-xl mb-16 leading-relaxed font-light">
                Não entregamos apenas projetos ou laudos. Entregamos obras concluídas com qualidade, 
                dentro do prazo e com a segurança jurídica para que você foque no que realmente importa.
              </p>
              <div className="grid sm:grid-cols-2 gap-12">
                {[
                  { title: 'EXPERTISE B2B', desc: 'Focados em grandes clientes e projetos de alto padrão.' },
                  { title: 'AGILIDADE', desc: 'Respostas rápidas e mobilização eficiente de equipes.' },
                  { title: 'TECNOLOGIA', desc: 'Uso de BIM, drones e softwares de última geração.' },
                  { title: 'CONFIABILIDADE', desc: 'Histórico impecável de qualidade e cumprimento de prazos.' },
                ].map((item, i) => (
                  <div key={i} className="space-y-4">
                    <h4 className="font-display font-bold text-black uppercase tracking-tight">{item.title}</h4>
                    <p className="technical-label text-black/40">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square border border-black/10 p-4">
                <TechnicalImage 
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&q=75&w=800&fm=webp" 
                  alt="Edifício Construído" 
                  className="w-full h-full opacity-80"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-mineral hidden lg:flex items-center justify-center p-8 text-center">
                <span className="technical-label text-black font-bold leading-tight">QUALIDADE EM CADA DETALHE</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
