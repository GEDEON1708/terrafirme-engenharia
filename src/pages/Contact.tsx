import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ArrowRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    nome: '',
    empresa: '',
    cargo: '',
    email: '',
    whatsapp: '',
    demanda: '',
    mensagem: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formState.nome.trim().length < 3) {
      newErrors.nome = 'NOME MUITO CURTO (MÍN. 3 CARACTERES)';
    }
    
    if (!formState.empresa.trim()) {
      newErrors.empresa = 'CAMPO OBRIGATÓRIO';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      newErrors.email = 'E-MAIL INVÁLIDO';
    }
    
    if (formState.whatsapp.trim().length < 10) {
      newErrors.whatsapp = 'TELEFONE INVÁLIDO';
    }
    
    if (!formState.demanda) {
      newErrors.demanda = 'POR FAVOR, SELECIONE O TIPO DE DEMANDA';
    }
    
    if (formState.mensagem.trim().length < 10) {
      newErrors.mensagem = 'DESCREVA MELHOR SUA DEMANDA (MÍN. 10 CARACTERES)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setErrors({});
      setFormState({
        nome: '',
        empresa: '',
        cargo: '',
        email: '',
        whatsapp: '',
        demanda: '',
        mensagem: ''
      });
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-brand-obsidian pt-40"
    >
      {/* Header Section */}
      <section className="container-custom mb-12 md:mb-32">
        <h1 className="text-display text-5xl md:text-[10vw] text-white">
          CONTATO <br />
          <span className="text-white/20">COMERCIAL.</span>
        </h1>
      </section>

      <section className="container-custom pb-40">
        <div className="grid lg:grid-cols-3 gap-1">
          {/* Contact Info */}
          <div className="space-y-1 border border-white/5">
            <div className="p-8 md:p-12 border-b border-white/5">
              <div className="technical-label text-brand-mineral mb-8">CANAIS DIRETOS</div>
              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="technical-label text-white/20 uppercase">TELEFONE</div>
                  <a href="tel:+551134567890" className="text-xl md:text-2xl font-display font-bold text-white hover:text-brand-mineral transition-colors">+55 (11) 3456-7890</a>
                </div>
                <div className="space-y-4">
                  <div className="technical-label text-white/20 uppercase">E-MAIL</div>
                  <a href="mailto:comercial@terrafirme.com.br" className="text-xl md:text-2xl font-display font-bold text-white hover:text-brand-mineral transition-colors">comercial@terrafirme.com.br</a>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 border-b border-white/5">
              <div className="technical-label text-brand-mineral mb-8">SEDE CORPORATIVA</div>
              <div className="space-y-4">
                <div className="technical-label text-white/20 uppercase">ENDEREÇO</div>
                <p className="text-xl md:text-2xl font-display font-bold text-white leading-tight uppercase tracking-tight">
                  AV. DAS CONSTRUÇÕES, 850 <br />
                  SALA 301, ALPHAVILLE <br />
                  SP - BRASIL
                </p>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="technical-label text-brand-mineral mb-8">ATENDIMENTO</div>
              <div className="space-y-4">
                <div className="technical-label text-white/20 uppercase">HORÁRIO</div>
                <p className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-tight">SEG A SEX: 08H ÀS 18H</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 border border-white/5 p-8 md:p-20">
            <div className="technical-label text-brand-mineral mb-12">SOLICITAR ORÇAMENTO TÉCNICO</div>
            
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-brand-mineral/10 p-16 text-center border border-brand-mineral/20"
              >
                <div className="w-16 h-16 bg-brand-mineral flex items-center justify-center text-black mx-auto mb-8">
                  <Send size={24} />
                </div>
                <h4 className="text-3xl font-display font-bold text-brand-mineral mb-6 uppercase tracking-tight">MENSAGEM ENVIADA</h4>
                <p className="text-white/60 mb-12 font-light leading-relaxed">
                  Agradecemos seu interesse. Um de nossos especialistas seniores entrará em contato em até 24 horas úteis.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="technical-label text-white hover:text-brand-mineral transition-colors"
                >
                  [ ENVIAR NOVA MENSAGEM ]
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
                <div className="grid md:grid-cols-2 gap-6 md:gap-12">
                  <div className="space-y-4">
                    <label className="technical-label text-white/20 uppercase">NOME COMPLETO</label>
                    <input
                      type="text"
                      placeholder="NOME"
                      autoComplete="name"
                      className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight ${errors.nome ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                      value={formState.nome}
                      onChange={(e) => setFormState({...formState, nome: e.target.value})}
                    />
                    {errors.nome && <p className="text-[10px] text-red-500 font-mono">{errors.nome}</p>}
                  </div>
                  <div className="space-y-4">
                    <label className="technical-label text-white/20 uppercase">EMPRESA</label>
                    <input
                      type="text"
                      placeholder="CORPORAÇÃO"
                      autoComplete="organization"
                      className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight ${errors.empresa ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                      value={formState.empresa}
                      onChange={(e) => setFormState({...formState, empresa: e.target.value})}
                    />
                    {errors.empresa && <p className="text-[10px] text-red-500 font-mono">{errors.empresa}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-12">
                  <div className="space-y-4">
                    <label className="technical-label text-white/20 uppercase">E-MAIL CORPORATIVO</label>
                    <input
                      type="email"
                      placeholder="EMAIL@EMPRESA.COM"
                      autoComplete="email"
                      inputMode="email"
                      className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight ${errors.email ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-mono">{errors.email}</p>}
                  </div>
                  <div className="space-y-4">
                    <label className="technical-label text-white/20 uppercase">WHATSAPP / TELEFONE</label>
                    <input
                      type="tel"
                      placeholder="+55 (00) 00000-0000"
                      autoComplete="tel"
                      inputMode="tel"
                      className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight ${errors.whatsapp ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                      value={formState.whatsapp}
                      onChange={(e) => setFormState({...formState, whatsapp: e.target.value})}
                    />
                    {errors.whatsapp && <p className="text-[10px] text-red-500 font-mono">{errors.whatsapp}</p>}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="technical-label text-white/20 uppercase">TIPO DE DEMANDA</label>
                  <select
                    className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight appearance-none cursor-pointer ${errors.demanda ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                    value={formState.demanda}
                    onChange={(e) => setFormState({...formState, demanda: e.target.value})}
                  >
                    <option value="" className="bg-brand-obsidian">SELECIONE O TIPO DE DEMANDA</option>
                    <option value="Projetos Estruturais" className="bg-brand-obsidian">PROJETOS ESTRUTURAIS</option>
                    <option value="Gerenciamento de Obras" className="bg-brand-obsidian">GERENCIAMENTO DE OBRAS</option>
                    <option value="Fundações e Contenção" className="bg-brand-obsidian">FUNDAÇÕES E CONTENÇÃO</option>
                    <option value="Infraestrutura Urbana" className="bg-brand-obsidian">INFRAESTRUTURA URBANA</option>
                    <option value="Licenciamento" className="bg-brand-obsidian">LICENCIAMENTO E APROVAÇÕES</option>
                    <option value="Outros" className="bg-brand-obsidian">OUTROS</option>
                  </select>
                  {errors.demanda && <p className="text-[10px] text-red-500 font-mono">{errors.demanda}</p>}
                </div>

                <div className="space-y-4">
                  <label className="technical-label text-white/20 uppercase">MENSAGEM / CONTEXTO</label>
                  <textarea
                    rows={4}
                    placeholder="DESCREVA O PROJETO OU A OBRA..."
                    className={`w-full bg-transparent border-b py-4 outline-none transition-all text-white text-base md:text-lg font-display uppercase tracking-tight resize-none ${errors.mensagem ? 'border-red-500' : 'border-white/10 focus:border-brand-mineral focus:bg-white/5'}`}
                    value={formState.mensagem}
                    onChange={(e) => setFormState({...formState, mensagem: e.target.value})}
                  />
                  {errors.mensagem && <p className="text-[10px] text-red-500 font-mono">{errors.mensagem}</p>}
                </div>

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-white hover:bg-brand-mineral text-black py-8 font-display font-bold text-xl transition-all flex items-center justify-center gap-4 disabled:opacity-50 uppercase tracking-tight"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      ENVIAR SOLICITAÇÃO <ArrowRight size={20} />
                    </>
                  )}
                </button>
                <p className="technical-label text-center text-white/20 uppercase">
                  SEUS DADOS ESTÃO PROTEGIDOS DE ACORDO COM A LGPD.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 md:py-40">
        <div className="container-custom">
          <div className="max-w-3xl mb-12 md:mb-32">
            <div className="technical-label text-black/40 mb-8">KNOWLEDGE // BASE</div>
            <h2 className="text-display text-3xl md:text-5xl text-black uppercase leading-tight">
              PERGUNTAS <br /> FREQUENTES.
            </h2>
          </div>

          <div className="max-w-4xl space-y-1">
            {[
              { q: 'A TerraFirme atende somente grandes construtoras?', a: 'Não. Embora tenhamos grandes players em nosso portfólio, atendemos construtoras e incorporadoras de todos os portes que buscam excelência técnica.' },
              { q: 'Vocês atuam em todo o território nacional?', a: 'Sim. Nossa sede é em São Paulo, mas temos equipe e logística preparada para atender projetos em qualquer estado do Brasil.' },
              { q: 'É possível contratar suporte técnico sob demanda?', a: 'Sim. Oferecemos tanto contratos de suporte contínuo quanto consultorias pontuais para projetos específicos.' },
              { q: 'A empresa realiza visitas técnicas e acompanhamento de obras?', a: 'Com certeza. Acreditamos que a engenharia civil se faz no canteiro. Nossa equipe realiza visitas frequentes e fiscalização direta.' },
            ].map((item, i) => (
              <details key={i} className="group border border-black/5">
                <summary className="p-8 md:p-12 cursor-pointer flex items-center justify-between font-display font-bold text-black uppercase tracking-tight list-none hover:bg-black/5 transition-colors">
                  {item.q}
                  <ChevronDown className="group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-8 md:p-12 pt-0 text-black/60 leading-relaxed font-light text-base md:text-lg">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);
