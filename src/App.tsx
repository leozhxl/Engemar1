import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Shield,
  Building2,
  ChevronRight,
  Plus,
  Minus,
  HardHat,
  Factory,
  Clock,
  CheckCircle2,
  Layers,
  Zap,
  Leaf,
  Settings,
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.slice(1);
        const element = document.getElementById(id || '');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nome = data.get('nome') as string;
    const empresa = data.get('empresa') as string;
    const whatsapp = data.get('whatsapp') as string;
    const email = data.get('email') as string;
    const tipo = data.get('tipo') as string;
    const area = data.get('area') as string;

    const msg = `Olá! Gostaria de solicitar um orçamento.

*Nome:* ${nome}
*Empresa:* ${empresa || 'Não informado'}
*WhatsApp:* ${whatsapp}
*E-mail:* ${email}
*Tipo de estrutura:* ${tipo}
*Área / Cidade:* ${area || 'Não informado'}`;

    window.open(`https://wa.me/5548999773095?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSubmitted(true);
  };

  const navLinks = [
    { label: 'Produtos', href: '#produtos' },
    { label: 'Como funciona', href: '#processo' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Cases', href: '#depoimentos' },
    { label: 'FAQ', href: '#faq' },
  ];

  const features = [
    { icon: Shield, label: 'Durável', desc: 'Vida útil de 50+ anos sem manutenção estrutural' },
    { icon: Zap, label: 'Rápido', desc: 'Até 40% mais rápido que construção convencional' },
    { icon: Settings, label: 'Resistente', desc: 'Fabricado para ambientes agressivos e cargas pesadas' },
    { icon: Leaf, label: 'Sustentável', desc: 'Concreto reciclável com menor impacto ambiental' },
    { icon: Layers, label: 'Modular', desc: 'Expansão planejada sem parar as operações' },
  ];

  const solutions = [
    { label: 'Galpão Industrial', color: '#2C3035', accent: '#E85D1A', photo: '/galpao industrial.png' },
    { label: 'Armazém & Câmara Fria', color: '#1E2226', accent: '#E85D1A', photo: '/camera fria.png' },
    { label: 'Centro de Distribuição', color: '#3A3F45', accent: '#E85D1A', photo: '/centro de distribuiçao.png' },
    { label: 'Estrutura Modular', color: '#2C3035', accent: '#E85D1A', photo: '/estrutura modelar.png' },
  ];

  const processSteps = [
    { num: '01', title: 'Visita técnica', desc: 'Engenheiro vai até o terreno para levantar dados, entender a operação e identificar condicionantes do projeto.' },
    { num: '02', title: 'Anteprojeto', desc: 'Planta baixa, cortes e memorial descritivo em até 5 dias úteis, com 2 rodadas de revisão inclusas.' },
    { num: '03', title: 'Fabricação', desc: 'Peças produzidas em fábrica própria com controle ABNT NBR 9062. Rastreabilidade total por lote.' },
    { num: '04', title: 'Montagem', desc: 'Equipe especializada em campo. Cronograma semanal compartilhado com o cliente.' },
    { num: '05', title: 'Entrega e laudo', desc: 'Vistoria final com laudo de conformidade estrutural e garantia de 5 anos documentada em contrato.' },
  ];

  const diferenciais = [
    { icon: Shield, title: 'Concreto que resiste ao tempo', desc: 'Vida útil de 50+ anos. Não enferruja, não precisa de pintura e mantém resistência em ambientes agressivos.' },
    { icon: Clock, title: 'Até 40% mais rápido', desc: 'Peças chegam prontas da fábrica. Montagem paralela à fundação comprime meses em semanas.' },
    { icon: HardHat, title: 'Custo previsível', desc: 'Orçamento fechado antes do início da obra. Sem aditivos — a fábrica controla o ambiente de produção.' },
    { icon: Building2, title: 'Projeto BIM completo', desc: 'Modelo digital 3D da estrutura, facilitando aprovações na prefeitura e futuras integrações.' },
    { icon: Factory, title: 'Fábrica própria no Sul', desc: 'Produção e qualidade sob controle total. Rastreabilidade de cada peça — sem intermediários.' },
    { icon: CheckCircle2, title: 'Garantia contratual de 5 anos', desc: 'Laudo estrutural pós-obra e garantia em contrato. Qualquer não-conformidade: mobilizamos sem custo.' },
  ];

  const metrics = [
    { value: '300+', label: 'Obras entregues' },
    { value: '18', label: 'Anos de mercado' },
    { value: '12', label: 'Estados atendidos' },
    { value: '98%', label: 'Obras no prazo' },
    { value: '5 anos', label: 'Garantia estrutural' },
  ];

  const testimonials = [
    {
      quote: 'O galpão ficou pronto em 90 dias, dentro do orçamento combinado. A equipe de montagem foi impecável e o laudo estrutural chegou no dia da entrega. Já estamos contratando a segunda fase.',
      author: 'Marcelo Santos',
      role: 'Diretor — Metalúrgica Rex, RS',
    },
    {
      quote: 'Precisávamos ampliar o frigorífico sem parar a produção. A Engemar entregou a estrutura modular funcionando em paralelo. Impressionante o nível de planejamento que apresentaram.',
      author: 'Ana Claudia Ferreira',
      role: 'Sócia-diretora — FrigoBom, SC',
    },
    {
      quote: 'Comparei com estrutura metálica e construção convencional. O pré-moldado saiu 28% mais barato no total de custo de vida em 20 anos. A decisão foi técnica, não de preço.',
      author: 'Roberto Perini',
      role: 'CEO — Logística Sul, PR',
    },
  ];

  const faqs = [
    { q: 'Qual é o prazo médio de obra?', a: 'Depende do porte e complexidade. Galpões até 1.500 m² ficam prontos em 60 a 90 dias após aprovação do projeto. Estruturas maiores de 5.000 m² costumam ser entregues em 4 a 6 meses. O cronograma é formalizado no contrato.' },
    { q: 'O pré-moldado é mais resistente que a estrutura metálica?', a: 'Em ambientes corrosivos (agroindústria, frigoríficos, proximidade do mar), o concreto leva vantagem por não precisar de proteção anticorrosão contínua. Para cargas dinâmicas muito elevadas, avaliamos caso a caso qual sistema é mais adequado.' },
    { q: 'Vocês fazem o projeto elétrico, hidráulico e de cobertura?', a: 'Entregamos a estrutura principal completa. Para instalações complementares, temos parceiros certificados que trabalham integrados ao nosso cronograma.' },
    { q: 'Como funciona o pagamento?', a: 'Modelo baseado em etapas: sinal na assinatura, parcela na aprovação do projeto, pagamentos na entrega de peças e montagem, e saldo na entrega final com laudo. Condições negociadas para cada projeto.' },
    { q: 'Atendem em todo o Brasil?', a: 'Sim. Nossa base fica no Sul, mas atendemos projetos em todo o território nacional. Projetos fora da região Sul têm especificações logísticas avaliadas no orçamento.' },
    { q: 'A estrutura pode ser ampliada no futuro?', a: 'Absolutamente. Todo projeto é entregue com previsão de expansão documentada — tanto pela modulação das peças quanto pela reserva de carga na fundação.' },
  ];

  const clientLogos = ['LOGÍSTICA SUL', 'FRIGOBOM', 'AGROTEC GRÃOS', 'TRANS CAXIAS', 'METALÚRGICA REX', 'ROTA DISTRIBUIDORA'];

  /* ─── Architectural SVG visuals ─── */

  const SolutionCard = ({ color, accent, index }: { label?: string; color: string; accent: string; index: number }) => {
    const patterns = [
      /* vertical lines */ (
        <g key="p">
          {[30,55,80,105,130].map(x => <line key={x} x1={x} y1="10" x2={x} y2="130" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>)}
          <rect x="0" y="90" width="160" height="40" fill="rgba(0,0,0,0.3)"/>
          <rect x="0" y="10" width="160" height="30" fill="rgba(0,0,0,0.2)"/>
        </g>
      ),
      /* horizontal panels */ (
        <g key="p">
          {[25,45,65,85,105,125].map(y => <rect key={y} x="0" y={y} width="160" height="1" fill="rgba(255,255,255,0.06)"/>)}
          <rect x="20" y="30" width="120" height="70" fill="rgba(0,0,0,0.25)"/>
        </g>
      ),
      /* diagonal grid */ (
        <g key="p">
          {[-20,0,20,40,60,80,100,120,140,160].map(x => (
            <line key={x} x1={x} y1="0" x2={x+80} y2="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          ))}
        </g>
      ),
      /* boxes */ (
        <g key="p">
          <rect x="10" y="20" width="60" height="80" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
          <rect x="90" y="30" width="60" height="60" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
          <rect x="50" y="50" width="60" height="40" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
        </g>
      ),
      /* perforated */ (
        <g key="p">
          {Array.from({length: 4}, (_, row) =>
            Array.from({length: 8}, (_, col) => (
              <circle key={`${row}-${col}`} cx={10+col*20} cy={20+row*25} r="4" fill="rgba(255,255,255,0.06)"/>
            ))
          )}
        </g>
      ),
    ];

    return (
      <svg viewBox="0 0 160 140" fill="none" className="w-full h-full">
        <rect width="160" height="140" fill={color}/>
        {patterns[index % patterns.length]}
        <rect x="0" y="110" width="160" height="30" fill="rgba(0,0,0,0.5)"/>
        <rect x="0" y="108" width="40" height="3" fill={accent}/>
      </svg>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A18]">

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A18]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img
              src="/WhatsApp Image 2026-06-30 at 14.24.09.jpeg"
              alt="Engemar Pavilhão Pré-Moldados"
              className="h-12 w-36 object-contain"
              style={{ filter: 'invert(1)', mixBlendMode: 'screen' }}
            />
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-white/70 hover:text-white text-sm font-medium transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <a href="#contato" className="hidden sm:flex bg-[#E85D1A] hover:bg-[#C44E12] text-white px-5 py-2 rounded text-sm font-semibold transition-colors">
            Solicitar orçamento
          </a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white p-2">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A18] border-t border-white/10 px-6 py-4">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white/70 hover:text-white text-sm font-medium">
                {link.label}
              </a>
            ))}
            <a href="#contato" onClick={() => setMobileMenuOpen(false)} className="block mt-4 bg-[#E85D1A] text-white text-center py-2 rounded text-sm font-semibold">
              Solicitar orçamento
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero — full-bleed photo background ── */}
      <section className="relative pt-16 min-h-screen flex flex-col">
        {/* Background photo */}
        <img
          src="/ChatGPT Image 30 de jun. de 2026, 13_35_58.png"
          alt="Pavilhão industrial pré-moldado"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay — bottom-heavy so photo reads at top */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A18]/90 via-[#1A1A18]/60 to-[#1A1A18]/20"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A18]/80 via-transparent to-transparent"/>

        {/* Content */}
        <div className="relative flex-1 flex flex-col justify-center max-w-[1200px] mx-auto w-full px-8 lg:px-16 py-20 lg:py-28">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#E85D1A]/15 border border-[#E85D1A]/30 text-[#F5894E] px-3 py-1.5 text-xs font-semibold tracking-widest uppercase mb-8 rounded-sm w-fit">
              <ChevronRight className="w-3 h-3" />
              Engenharia em pré-moldado
            </div>

            <h1 className="font-heading font-extrabold leading-none text-white mb-4" style={{fontSize: 'clamp(2.8rem, 6vw, 5rem)'}}>
              PAVILHÕES<br/>INDUSTRIAIS
              <span className="text-[#E85D1A] block">QUE DURAM<br/>DÉCADAS.</span>
            </h1>

            <p className="text-white/65 text-base lg:text-lg leading-relaxed mb-10 max-w-sm">
              Estruturas pré-moldadas de concreto para galpões, armazéns e centros logísticos. Do projeto executivo à entrega com chave na mão.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a href="#contato" className="bg-[#E85D1A] hover:bg-[#C44E12] text-white px-7 py-3.5 rounded font-semibold transition-colors text-sm">
                Solicitar orçamento grátis
              </a>
              <a href="#processo" className="border border-white/30 hover:border-white/60 text-white/80 hover:text-white px-7 py-3.5 rounded font-medium transition-colors text-sm backdrop-blur-sm">
                Ver como funciona
              </a>
            </div>

            {/* Mini metrics */}
            <div className="flex gap-8 border-t border-white/15 pt-8">
              {[
                { v: '300+', l: 'obras entregues' },
                { v: '50+', l: 'anos de vida útil' },
                { v: '5 anos', l: 'garantia estrutural' },
              ].map(m => (
                <div key={m.l}>
                  <span className="font-heading text-2xl font-extrabold text-[#E85D1A] block">{m.v}</span>
                  <span className="text-white/50 text-xs uppercase tracking-wider">{m.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust logos strip */}
        <div className="relative border-t border-white/10 bg-[#1A1A18]/60 backdrop-blur-sm px-8 lg:px-16 py-5 flex items-center gap-6 flex-wrap">
          <span className="text-xs font-semibold tracking-widest uppercase text-white/30 whitespace-nowrap">Clientes:</span>
          {clientLogos.map(logo => (
            <span key={logo} className="font-heading text-xs font-bold tracking-widest text-white/25">{logo}</span>
          ))}
        </div>
      </section>

      {/* ── Features Strip (like reference) ── */}
      <section className="bg-[#2C3035] border-y border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map(f => (
              <div key={f.label} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center mb-3">
                  <f.icon className="w-5 h-5 text-white/70" strokeWidth={1.5}/>
                </div>
                <span className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-1">{f.label}</span>
                <p className="text-white/40 text-xs leading-snug">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Solutions (like reference photo grid) ── */}
      <section id="produtos" className="py-20 bg-[#F2F0EC]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">O que construímos</p>
          <h2 className="font-heading text-center text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-2">
            NOSSAS SOLUÇÕES EM PRÉ-MOLDADO
          </h2>
          <p className="text-center text-[#8A8A82] text-sm mb-10 max-w-lg mx-auto">
            Cada estrutura é calculada pela nossa equipe de engenharia com concreto pré-moldado de alta resistência, adequada à operação do cliente.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {solutions.map((s, i) => (
              <div key={s.label} className="group cursor-pointer w-64">
                <div className="relative overflow-hidden rounded" style={{paddingBottom: '70%'}}>
                  {s.photo ? (
                    <img src={s.photo} alt={s.label} className="absolute inset-0 w-full h-full object-cover object-center"/>
                  ) : (
                    <div className="absolute inset-0">
                      <SolutionCard {...s} index={i}/>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <span className="font-heading text-white text-sm font-bold uppercase tracking-wide leading-tight block">{s.label}</span>
                  </div>
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#E85D1A] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section id="processo" className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">Como funciona</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-2">DO BRIEFING À ENTREGA<br/>EM 5 ETAPAS</h2>
          <p className="text-[#5C5C58] text-base mb-12 max-w-md">
            Processo claro, prazos cumpridos e um interlocutor único do início ao fim.
          </p>

          <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-8 relative">
            <div className="hidden lg:block absolute top-7 left-8 right-8 h-px bg-[rgba(44,48,53,0.10)]"/>
            {processSteps.map((step, idx) => (
              <div key={step.num} className="relative">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-heading text-lg font-extrabold mb-5 border-4 border-white ${idx === 0 ? 'bg-[#E85D1A]' : 'bg-[#2C3035]'} text-white relative z-10`}>
                  {step.num}
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-[#5C5C58] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Diferenciais ── */}
      <section id="diferenciais" className="py-20 bg-[#2C3035]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">Por que Engemar</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">ENGENHARIA QUE NÃO<br/>CEDE EM QUALIDADE</h2>
          <p className="text-white/50 text-base mb-12 max-w-md">
            Cada decisão equilibra custo, prazo e durabilidade — o que nos diferencia de estruturas metálicas e construção convencional.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {diferenciais.map((dif) => (
              <div key={dif.title} className="bg-white/5 border border-white/8 rounded p-6 hover:bg-white/8 transition-colors">
                <div className="w-10 h-10 rounded bg-[#E85D1A]/15 border border-[#E85D1A]/20 flex items-center justify-center mb-4">
                  <dif.icon className="w-5 h-5 text-[#E85D1A]" strokeWidth={1.75}/>
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2">{dif.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{dif.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metrics ── */}
      <section className="py-14 bg-[#E85D1A]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <span className="font-heading text-4xl lg:text-5xl font-extrabold text-white block">{m.value}</span>
                <span className="text-sm text-white/70 mt-1 block">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="depoimentos" className="py-20 bg-[#FAFAF8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">Quem já construiu</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-10">O QUE NOSSOS CLIENTES<br/>DIZEM SOBRE NÓS</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white border border-[rgba(44,48,53,0.10)] rounded p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({length:5}).map((_,i) => (
                    <svg key={i} className="w-4 h-4 fill-[#E85D1A]" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-[#1A1A18] leading-relaxed italic text-sm mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3 border-t border-[rgba(44,48,53,0.08)] pt-4">
                  <div className="w-9 h-9 rounded-full bg-[#2C3035] flex items-center justify-center font-heading font-bold text-white text-xs">
                    {t.author.split(' ').map(n => n[0]).slice(0,2).join('')}
                  </div>
                  <div>
                    <span className="block font-semibold text-sm">{t.author}</span>
                    <span className="text-xs text-[#8A8A82]">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">Dúvidas frequentes</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-10">PERGUNTAS QUE CHEGAM<br/>ANTES DO ORÇAMENTO</h2>

          <div className="max-w-2xl">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`border-b border-[rgba(44,48,53,0.10)] py-5 ${idx === 0 ? 'border-t' : ''}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center font-heading text-lg font-bold text-left gap-4"
                >
                  {faq.q}
                  {openFaq === idx
                    ? <Minus className="w-4 h-4 text-[#E85D1A] flex-shrink-0"/>
                    : <Plus className="w-4 h-4 text-[#E85D1A] flex-shrink-0"/>}
                </button>
                <div className="faq-content" style={{display:'grid', gridTemplateRows: openFaq === idx ? '1fr' : '0fr', transition:'grid-template-rows 0.3s ease-out'}}>
                  <div style={{overflow:'hidden'}}>
                    <p className="text-sm text-[#5C5C58] leading-relaxed pt-3">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section id="contato" className="bg-[#1A1A18] relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2">

          {/* Left: info */}
          <div className="px-8 lg:px-16 py-20 border-r border-white/8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-4">Fale com um engenheiro</p>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-none mb-6">
              SOLICITE SEU<br/>ORÇAMENTO<br/><span className="text-[#E85D1A]">SEM COMPROMISSO</span>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-10 max-w-xs">
              Nosso engenheiro entra em contato em até 24 horas com uma análise preliminar gratuita do seu projeto.
            </p>

            <div className="space-y-5">
              {[
                { icon: '📞', label: 'Telefone', value: '(48) 99977-3095' },
                { icon: '✉️', label: 'E-mail', value: 'comercial@engemar.com.br' },
                { icon: '📍', label: 'Localização', value: 'BR-101, Km 441 - Jaguarari, Santa Rosa do Sul - SC, 88965-000' },
              ].map(c => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-[#E85D1A]/10 border border-[#E85D1A]/20 flex items-center justify-center text-base flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <span className="block text-xs text-white/30 uppercase tracking-wider mb-0.5">{c.label}</span>
                    <span className="text-white/80 text-sm">{c.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="px-8 lg:px-16 py-20 bg-[#2C3035]/50">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#E85D1A]/15 border border-[#E85D1A]/30 flex items-center justify-center mb-4">
                  <ChevronRight className="w-7 h-7 text-[#E85D1A]"/>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">Mensagem enviada!</h3>
                <p className="text-white/50 text-sm">Entraremos em contato em até 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Nome completo *</label>
                    <input name="nome" type="text" required className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#E85D1A] outline-none transition-colors"/>
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Empresa</label>
                    <input name="empresa" type="text" className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#E85D1A] outline-none transition-colors"/>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">WhatsApp *</label>
                    <input name="whatsapp" type="tel" required className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#E85D1A] outline-none transition-colors"/>
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">E-mail *</label>
                    <input name="email" type="email" required className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#E85D1A] outline-none transition-colors"/>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Tipo de estrutura *</label>
                  <select name="tipo" required className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white/70 text-sm focus:border-[#E85D1A] outline-none transition-colors">
                    <option value="" className="bg-[#2C3035]">Selecione...</option>
                    <option className="bg-[#2C3035]">Galpão industrial</option>
                    <option className="bg-[#2C3035]">Armazém / câmara fria</option>
                    <option className="bg-[#2C3035]">Centro de distribuição</option>
                    <option className="bg-[#2C3035]">Expansão de estrutura existente</option>
                    <option className="bg-[#2C3035]">Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Área aproximada e cidade</label>
                  <input name="area" type="text" placeholder="Ex: 2.000 m² — Santa Rosa do Sul, SC" className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:border-[#E85D1A] outline-none transition-colors"/>
                </div>
                <button type="submit" className="w-full bg-[#E85D1A] hover:bg-[#C44E12] text-white py-4 rounded-sm font-semibold transition-colors flex items-center justify-center gap-2 text-sm tracking-wide mt-2">
                  SOLICITAR ORÇAMENTO GRÁTIS <ChevronRight className="w-4 h-4"/>
                </button>
                <p className="text-xs text-white/20 text-center">Seus dados são confidenciais e não serão compartilhados.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#111] py-12 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div>
              <a href="#" className="mb-3 block">
                <img
                  src="/WhatsApp Image 2026-06-30 at 14.24.09.jpeg"
                  alt="Engemar Pavilhão Pré-Moldados"
                  className="h-16 w-auto object-contain"
                  style={{ filter: 'invert(1)', mixBlendMode: 'screen' }}
                />
              </a>
              <p className="text-sm text-white/45 leading-relaxed">
                Soluções em pavilhões pré-moldados de concreto para a indústria brasileira. Engenharia, fabricação e montagem.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white/70 mb-4">Produtos</h4>
              <ul className="space-y-2">
                {['Galpões industriais','Armazéns','CD logístico','Expansão modular'].map(p => (
                  <li key={p}><a href="#produtos" className="text-sm text-white/40 hover:text-white/70 transition-colors">{p}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white/70 mb-4">Empresa</h4>
              <ul className="space-y-2">
                {[['Diferenciais','#diferenciais'],['Como funciona','#processo'],['Clientes','#depoimentos'],['FAQ','#faq']].map(([l,h]) => (
                  <li key={l}><a href={h} className="text-sm text-white/40 hover:text-white/70 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white/70 mb-4">Contato</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-white/40"><Phone className="w-3.5 h-3.5"/>(48) 99977-3095</li>
                <li className="flex items-center gap-2 text-sm text-white/40"><Mail className="w-3.5 h-3.5"/>comercial@engemar.com.br</li>
                <li className="flex items-center gap-2 text-sm text-white/40"><MapPin className="w-3.5 h-3.5"/>Santa Rosa do Sul, SC</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-white/30">© 2025 Engemar. Todos os direitos reservados.</span>
            <span className="text-xs bg-white/5 px-3 py-1 rounded text-white/30">CREA-PR 000.000-0</span>
          </div>
        </div>
      </footer>

      {/* ── WhatsApp Float ── */}
      <a
        href="https://wa.me/5548999773095?text=Olá,%20quero%20solicitar%20um%20orçamento%20de%20pavilhão%20pré-moldado."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-7 right-7 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;
