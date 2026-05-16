import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-obsidian text-white pt-32 pb-12 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-32">
          <div className="space-y-12">
            <Link to="/" className="flex flex-col leading-none group">
              <span className="text-3xl font-display font-bold tracking-tighter text-white group-hover:text-brand-mineral transition-colors">TERRAFIRME.</span>
              <span className="technical-label text-white/40 mt-2">CONSTRUÇÃO // ENGENHARIA CIVIL</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-light">
              EXCELÊNCIA TÉCNICA E INOVAÇÃO EM ENGENHARIA CIVIL. 
              COMPROMISSO COM A QUALIDADE, SEGURANÇA E PONTUALIDADE EM CADA OBRA.
            </p>
            <div className="flex items-center gap-6">
              {[Linkedin, Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-white/40 hover:text-brand-mineral transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="technical-label text-brand-mineral mb-10">NAVEGAÇÃO //</div>
            <ul className="space-y-6">
              {[
                { name: 'SOBRE NÓS', path: '/sobre' },
                { name: 'SERVIÇOS', path: '/servicos' },
                { name: 'SOLUÇÕES', path: '/solucoes' },
                { name: 'PROJETOS', path: '/projetos' },
                { name: 'PARCEIROS', path: '/parceiros' },
                { name: 'CONTATO', path: '/contato' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/40 hover:text-white transition-colors text-xs font-display font-bold tracking-widest flex items-center gap-3 group"
                  >
                    <span className="w-4 h-[1px] bg-white/10 group-hover:w-8 group-hover:bg-brand-mineral transition-all"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="technical-label text-brand-mineral mb-10">ESPECIALIDADES //</div>
            <ul className="space-y-6">
              {[
                { name: 'PROJETOS ESTRUTURAIS', path: '/servicos#projetos-estruturais' },
                { name: 'FUNDAÇÕES E CONTENÇÃO', path: '/servicos#fundacoes-contencao' },
                { name: 'GERENCIAMENTO DE OBRAS', path: '/servicos#gerenciamento-obras' },
                { name: 'EDIFICAÇÕES COMERCIAIS', path: '/servicos#edificacoes-comerciais' },
                { name: 'LICENCIAMENTO', path: '/servicos#licenciamento-aprovacoes' },
                { name: 'FISCALIZAÇÃO TÉCNICA', path: '/servicos#fiscalizacao-tecnica' },
              ].map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-white/40 hover:text-white transition-colors text-xs font-display font-bold tracking-widest flex items-center gap-3 group"
                  >
                    <span className="w-4 h-[1px] bg-white/10 group-hover:w-8 group-hover:bg-brand-mineral transition-all"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="technical-label text-brand-mineral mb-10">CONTATO //</div>
            <ul className="space-y-10">
              <li className="space-y-4">
                <div className="technical-label text-white/20 uppercase">SEDE</div>
                <div className="text-xs text-white/60 leading-relaxed font-display font-bold tracking-widest">
                  AV. DAS CONSTRUÇÕES, 850 <br />
                  SALA 301, ALPHAVILLE <br />
                  SP - BRASIL
                </div>
              </li>
              <li className="space-y-4">
                <div className="technical-label text-white/20 uppercase">DIRECT</div>
                <a href="tel:+551134567890" className="text-xs text-white/60 hover:text-brand-mineral transition-colors font-display font-bold tracking-widest block">
                  +55 (11) 3456-7890
                </a>
                <a href="mailto:contato@terrafirme.com.br" className="text-xs text-white/60 hover:text-brand-mineral transition-colors font-display font-bold tracking-widest block">
                  CONTATO@TERRAFIRME.COM.BR
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="technical-label text-white/20">
            © {currentYear} TERRAFIRME CONSTRUÇÃO & ENGENHARIA CIVIL. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-12">
            <Link to="/politica-de-privacidade" className="technical-label text-white/20 hover:text-white transition-colors">
              PRIVACY POLICY
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
