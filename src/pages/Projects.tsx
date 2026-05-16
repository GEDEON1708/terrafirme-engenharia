import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Filter } from 'lucide-react';
import { TechnicalImage } from '../components/TechnicalImage';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const projects = [
  {
    title: 'Edifício Volare: Torre Comercial 18 Pavimentos',
    location: 'Alphaville, SP',
    category: 'Edificações / Estrutura',
    desc: 'Construção completa de edifício corporativo em concreto armado de alto desempenho com lajes nervuradas e fachada em vidro estrutural.',
    challenge: 'Execução em lote urbano com restrição de vizinhança, exigindo cronograma rigoroso de trabalho noturno e controle acústico.',
    result: 'Entrega 22% antes do prazo contratado e certificação AQUA de sustentabilidade na categoria Ouro.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&q=60&w=1200&fm=webp'
  },
  {
    title: 'Centro Logístico Multimodal — Fase II',
    location: 'Cajamar, SP',
    category: 'Galpão Industrial',
    desc: 'Construção de galpão logístico de 45.000 m² com estrutura metálica, mezanino, docas automatizadas e piso industrial de alta resistência.',
    challenge: 'Prazo agressivo de 8 meses com pico simultâneo de 380 colaboradores em canteiro.',
    result: 'Conclusão no prazo com zero acidentes registrados e desvio de custo inferior a 2% do orçamento.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=60&w=1200&fm=webp'
  },
  {
    title: 'Via Expressa Urbana — Trecho Norte',
    location: 'Campinas, SP',
    category: 'Infraestrutura Viária',
    desc: 'Execução de 6,2 km de pavimentação em CBUQ com drenagem pluvial, sinalização e passagens subterrâneas de pedestres.',
    challenge: 'Obras em via de alto fluxo exigindo desvios de tráfego contínuos e trabalho em turnos noturnos.',
    result: 'Redução de 38% no tempo de deslocamento no trecho e aprovação integral na auditoria de qualidade da ARTESP.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=60&w=1200&fm=webp'
  },
  {
    title: 'Contenção de Encosta — Condomínio Serra Verde',
    location: 'Petrópolis, RJ',
    category: 'Fundações e Contenção',
    desc: 'Projeto e execução de cortina atirantada em solo grampeado para estabilização de encosta em área residencial de alto risco.',
    challenge: 'Topografia íngreme, solo com variações geotécnicas e necessidade de não interromper o acesso de moradores.',
    result: 'Estabilização completa da encosta e emissão de laudo de segurança pelo CREA, liberando 240 unidades habitacionais.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=60&w=1200&fm=webp'
  },
  {
    title: 'Hospital Regional — Fundações Especiais',
    location: 'Ribeirão Preto, SP',
    category: 'Fundações Profundas',
    desc: 'Execução de fundações em estacas hélice contínua monitorada para edifício hospitalar de 12 pavimentos em terreno com solo argiloso de baixa capacidade.',
    challenge: 'Solo com presença de argila mole a 8 m de profundidade e carga total de projeto superior a 25.000 tf.',
    result: 'Execução de 1.200 estacas sem recalques diferenciais e dentro de cronograma apertado de 90 dias.',
    image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&q=60&w=1200&fm=webp'
  }
];

export const Projects: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header Section */}
      <section className="container-custom mb-12 md:mb-32">
        <div className="technical-label text-brand-mineral mb-8">CASE // STUDIES</div>
        <h1 className="text-display text-4xl sm:text-5xl md:text-[10vw] text-white">
          PROJETOS <br />
          <span className="text-white/20">ENTREGUES.</span>
        </h1>
      </section>

      {/* Projects Grid */}
      <section className="container-custom pb-40">
        <div className="grid gap-12 md:gap-32">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group grid lg:grid-cols-2 gap-8 md:gap-24 items-start"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative aspect-video border border-white/10 p-4">
                  <TechnicalImage 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full opacity-60 group-hover:opacity-100 transition-all duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-8 left-8 bg-brand-mineral px-4 py-2 text-[10px] font-bold text-black uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>
              </div>

              <div className="space-y-12">
                <div className="flex items-center gap-4 text-brand-mineral">
                  <MapPin size={16} />
                  <span className="technical-label">{project.location}</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-tight leading-tight">
                  {project.title}
                </h3>
                <p className="text-white/40 text-xl leading-relaxed font-light">
                  {project.desc}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 md:gap-12 border-t border-white/10 pt-6 md:pt-12">
                  <div className="space-y-4">
                    <h4 className="technical-label text-white/20 uppercase">O DESAFIO</h4>
                    <p className="text-white/60 leading-relaxed font-light">{project.challenge}</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="technical-label text-white/20 uppercase">O RESULTADO</h4>
                    <p className="text-brand-mineral leading-relaxed font-bold">{project.result}</p>
                  </div>
                </div>

                <button className="technical-label text-white group-hover:text-brand-mineral transition-colors flex items-center gap-4 pt-8">
                  [ VER DETALHES DO CASE ] <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 md:py-40 text-center">
        <div className="container-custom">
          <div className="technical-label text-black/40 mb-8">CHALLENGE // SOLUTION</div>
          <h2 className="text-display text-5xl text-black uppercase leading-tight mb-12">
            TEM UM PROJETO <br /> PARA CONSTRUIR?
          </h2>
          <p className="text-black/60 text-xl max-w-2xl mx-auto mb-16 font-light leading-relaxed">
            Nossa equipe está pronta para analisar seu empreendimento e propor a melhor solução construtiva.
          </p>
          <button className="technical-label bg-black text-white px-16 py-6 hover:bg-brand-mineral hover:text-black transition-colors">
            [ FALAR COM UM ESPECIALISTA ]
          </button>
        </div>
      </section>
    </motion.div>
  );
};
