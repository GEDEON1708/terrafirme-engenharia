import React from 'react';
import { motion } from 'framer-motion';

export const Privacy: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40 pb-40"
    >
      <div className="container-custom max-w-4xl">
        <div className="technical-label text-brand-mineral mb-8">LEGAL // COMPLIANCE</div>
        <h1 className="text-display text-6xl text-white mb-20 uppercase">POLÍTICA DE <br /> PRIVACIDADE.</h1>
        
        <div className="space-y-16 text-white/60 font-light leading-relaxed text-lg">
          <section className="space-y-6">
            <h2 className="technical-label text-white uppercase">01. INTRODUÇÃO</h2>
            <p>
              A GEOFORT MINING & ENGINEERING ESTÁ COMPROMETIDA COM A PROTEÇÃO DE SEUS DADOS PESSOAIS. ESTA POLÍTICA DESCREVE COMO COLETAMOS E PROTEGEMOS AS INFORMAÇÕES EM CONFORMIDADE COM A LGPD.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="technical-label text-white uppercase">02. COLETA DE DADOS</h2>
            <p>
              COLETAMOS INFORMAÇÕES VOLUNTÁRIAS PARA FINS DE DIAGNÓSTICO TÉCNICO E CONTATO COMERCIAL:
            </p>
            <ul className="space-y-4 border-l border-brand-mineral/20 pl-8">
              <li className="technical-label text-white/40">IDENTIFICAÇÃO COMPLETA</li>
              <li className="technical-label text-white/40">E-MAIL CORPORATIVO</li>
              <li className="technical-label text-white/40">CONTATO DIRETO (WHATSAPP)</li>
              <li className="technical-label text-white/40">DADOS ORGANIZACIONAIS</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="technical-label text-white uppercase">03. SEGURANÇA</h2>
            <p>
              IMPLEMENTAMOS PROTOCOLOS TÉCNICOS RIGOROSOS PARA GARANTIR A INTEGRIDADE DOS DADOS. O ACESSO É RESTRITO A COLABORADORES AUTORIZADOS E MONITORADO CONTINUAMENTE.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="technical-label text-white uppercase">04. DIREITOS</h2>
            <p>
              O TITULAR DOS DADOS POSSUI O DIREITO DE SOLICITAR ACESSO, RETIFICAÇÃO OU EXCLUSÃO DE SUAS INFORMAÇÕES A QUALQUER MOMENTO VIA: <span className="text-brand-mineral">PRIVACIDADE@GEOFORT.COM.BR</span>
            </p>
          </section>

          <div className="pt-20 border-t border-white/5">
            <p className="technical-label text-white/20">
              ÚLTIMA ATUALIZAÇÃO: 13 DE MARÇO DE 2026 // GEOFORT COMPLIANCE UNIT
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
