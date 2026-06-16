import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Building2,
  ChevronRight,
  Plus,
  Minus,
  Send,
  HardHat,
  Factory,
  Warehouse,
  Layers,
  CheckCircle2,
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
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const navLinks = [
    { label: 'Produtos', href: '#produtos' },
    { label: 'Como funciona', href: '#processo' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Cases', href: '#depoimentos' },
    { label: 'FAQ', href: '#faq' },
  ];

  const products = [
    {
      title: 'Galpão Industrial',
      description: 'Estrutura robusta para manufatura, montagem e operações pesadas. Vãos livres de até 40 m sem pilares internos.',
      tags: ['Vão livre', 'Pé-direito alto', 'Ponte rolante'],
      thumb: 'industrial',
    },
    {
      title: 'Armazém & Câmara Fria',
      description: 'Projetado para armazenagem de insumos agrícolas, alimentos e produtos refrigerados com isolamento eficiente.',
      tags: ['Frigorífico', 'Silos', 'Câmara fria'],
      thumb: 'warehouse',
    },
    {
      title: 'Centro de Distribuição',
      description: 'Layout otimizado para operações logísticas com docas de carga/descarga, área de cross-docking e escritório integrado.',
      tags: ['Docas', 'Mezanino', 'E-commerce'],
      thumb: 'logistics',
    },
    {
      title: 'Expansão Modular',
      description: 'Sistema que permite ampliar a estrutura existente sem paralisar as operações. Crescimento planejado com perfeita integração.',
      tags: ['Modular', 'Sem parar', 'Planejado'],
      thumb: 'expansion',
    },
  ];

  const processSteps = [
    { num: '01', title: 'Visita técnica', desc: 'Engenheiro vai até o terreno para levantar dados, entender a operação e identificar condicionantes do projeto.' },
    { num: '02', title: 'Anteprojeto', desc: 'Planta baixa, cortes e memorial descritivo apresentados em até 5 dias úteis, com 2 rodadas de revisão inclusas.' },
    { num: '03', title: 'Fabricação', desc: 'Peças produzidas em fábrica própria com controle de qualidade ABNT NBR 9062. Rastreabilidade total por lote.' },
    { num: '04', title: 'Montagem', desc: 'Equipe especializada monta a estrutura em campo. Cronograma semanal compartilhado com o cliente via app.' },
    { num: '05', title: 'Entrega e laudo', desc: 'Vistoria final com laudo de conformidade estrutural e garantia de 5 anos na estrutura, documentada em contrato.' },
  ];

  const diferenciais = [
    { icon: Shield, title: 'Concreto que resiste ao tempo', desc: 'Vida útil projetada de 50+ anos. O pré-moldado de concreto não enferruja, não precisa de pintura e mantém resistência estrutural mesmo em ambientes agressivos.' },
    { icon: Clock, title: 'Até 40% mais rápido', desc: 'As peças chegam prontas da fábrica. A montagem é paralela à fundação, comprimindo cronogramas que levariam meses para semanas.' },
    { icon: HardHat, title: 'Custo previsível', desc: 'Orçamento fechado antes do início da obra. Sem aditivos por variações climáticas ou retrabalho — a fábrica controla o ambiente de produção.' },
    { icon: Building2, title: 'Projeto BIM completo', desc: 'Entregamos o modelo digital 3D da estrutura, facilitando aprovações na prefeitura e futuras integrações de instalações.' },
    { icon: Factory, title: 'Fábrica própria no Sul', desc: 'Produção e qualidade sob controle total. Visitamos clientes e temos rastreabilidade de cada peça — sem intermediários de fábrica.' },
    { icon: CheckCircle2, title: 'Garantia contratual de 5 anos', desc: 'Laudo estrutural pós-obra e garantia registrada em contrato. Em caso de qualquer não-conformidade estrutural, mobilizamos sem custo.' },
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
      quote: 'Comparei com estrutura metálica e com a construção convencional. O pré-moldado saiu 28% mais barato no total de custo de vida em 20 anos. A decisão foi técnica, não de preço.',
      author: 'Roberto Perini',
      role: 'CEO — Logística Sul, PR',
    },
  ];

  const faqs = [
    { q: 'Qual é o prazo médio de obra?', a: 'Depende do porte e da complexidade. Galpões de até 1.500 m² ficam prontos em 60 a 90 dias após aprovação do projeto. Estruturas maiores de 5.000 m² costumam ser entregues em 4 a 6 meses. O cronograma é formalizado no contrato.' },
    { q: 'O pré-moldado é mais resistente que a estrutura metálica?', a: 'Em ambientes corrosivos (agroindústria, frigoríficos, proximidade do mar), o concreto leva vantagem por não precisar de proteção anticorrosão contínua. Para cargas dinâmicas muito elevadas (pontes rolantes acima de 20 t), avaliamos caso a caso qual sistema é mais adequado tecnicamente e economicamente.' },
    { q: 'Vocês fazem o projeto elétrico, hidráulico e de cobertura?', a: 'Entregamos a estrutura principal completa. Para instalações complementares, temos parceiros certificados de confiança que trabalham de forma integrada ao nosso cronograma, ou podemos coordenar o projeto global contratado por você.' },
    { q: 'Como funciona o pagamento?', a: 'Seguimos um modelo baseado em etapas: sinal na assinatura do contrato, parcela na aprovação do projeto, pagamentos vinculados à entrega de peças e montagem, e saldo na entrega final com laudo. Condições específicas são negociadas para cada projeto.' },
    { q: 'Atendem em todo o Brasil?', a: 'Sim. Nossa base de operações fica no Sul, mas atendemos projetos em todo o território nacional. Projetos fora da região Sul têm especificações logísticas avaliadas no orçamento.' },
    { q: 'A estrutura pode ser ampliada no futuro?', a: 'Absolutamente. Todo projeto é entregue com previsão de expansão documentada — tanto pela modulação das peças quanto pela reserva de carga na fundação. Isso garante que a ampliação futura não exija demolição ou reforço não planejado.' },
  ];

  const clientLogos = ['LOGÍSTICA SUL', 'FRIGOBOM', 'AGROTEC GRÃOS', 'TRANS CAXIAS', 'METALÚRGICA REX', 'ROTA DISTRIBUIDORA'];

  const ProductThumb = ({ type }: { type: string }) => {
    if (type === 'industrial') {
      return (
        <svg viewBox="0 0 280 160" fill="none" className="w-full h-full">
          <rect x="20" y="100" width="240" height="6" fill="#8A8A82"/>
          <rect x="20" y="50" width="8" height="50" fill="#5C5C58"/>
          <rect x="252" y="50" width="8" height="50" fill="#5C5C58"/>
          <rect x="70" y="55" width="6" height="45" fill="#8A8A82"/>
          <rect x="140" y="55" width="6" height="45" fill="#8A8A82"/>
          <rect x="204" y="55" width="6" height="45" fill="#8A8A82"/>
          <polygon points="140,18 20,50 260,50" fill="#2C3035"/>
          <rect x="20" y="50" width="240" height="7" fill="#3A3F45"/>
          <rect x="100" y="68" width="80" height="32" fill="#1E2226" stroke="#8A8A82" strokeWidth="1.5"/>
        </svg>
      );
    }
    if (type === 'warehouse') {
      return (
        <svg viewBox="0 0 280 160" fill="none" className="w-full h-full">
          <rect x="10" y="100" width="260" height="6" fill="#8A8A82"/>
          <rect x="10" y="50" width="8" height="50" fill="#5C5C58"/>
          <rect x="262" y="50" width="8" height="50" fill="#5C5C58"/>
          <rect x="10" y="50" width="260" height="7" fill="#3A3F45"/>
          <rect x="10" y="57" width="260" height="3" fill="#E85D1A" opacity="0.5"/>
          <rect x="40" y="64" width="50" height="36" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="100" y="64" width="50" height="36" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="160" y="64" width="50" height="36" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="220" y="64" width="30" height="36" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="110" y="38" width="60" height="12" fill="#3A3F45"/>
          <polygon points="140,12 90,38 190,38" fill="#2C3035"/>
        </svg>
      );
    }
    if (type === 'logistics') {
      return (
        <svg viewBox="0 0 280 160" fill="none" className="w-full h-full">
          <rect x="10" y="100" width="260" height="6" fill="#8A8A82"/>
          <rect x="10" y="35" width="8" height="65" fill="#5C5C58"/>
          <rect x="262" y="35" width="8" height="65" fill="#5C5C58"/>
          <rect x="10" y="35" width="260" height="8" fill="#2C3035"/>
          <rect x="10" y="35" width="260" height="3" fill="#E85D1A" opacity="0.4"/>
          <rect x="35" y="60" width="44" height="40" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="90" y="60" width="100" height="40" fill="#1E2226" stroke="#8A8A82" strokeWidth="1.5"/>
          <rect x="201" y="60" width="44" height="40" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="100" y="43" width="80" height="17" fill="#3A3F45"/>
          <text x="140" y="54" textAnchor="middle" fill="#E85D1A" fontFamily="Inter,sans-serif" fontSize="7" fontWeight="600">DOCK</text>
        </svg>
      );
    }
    if (type === 'expansion') {
      return (
        <svg viewBox="0 0 280 160" fill="none" className="w-full h-full">
          <rect x="20" y="100" width="100" height="6" fill="#8A8A82"/>
          <rect x="160" y="100" width="100" height="6" fill="#8A8A82"/>
          <rect x="20" y="50" width="100" height="50" fill="#3A3F45" opacity="0.4" stroke="#5C5C58" strokeWidth="1"/>
          <rect x="160" y="60" width="100" height="40" fill="#3A3F45" opacity="0.3" stroke="#5C5C58" strokeWidth="1"/>
          <rect x="20" y="50" width="100" height="6" fill="#2C3035"/>
          <rect x="160" y="60" width="100" height="5" fill="#2C3035"/>
          <rect x="30" y="56" width="30" height="44" fill="#1E2226" stroke="#8A8A82" strokeWidth="1"/>
          <rect x="120" y="65" width="40" height="35" fill="#E85D1A" opacity="0.15" stroke="#E85D1A" strokeWidth="1"/>
          <text x="140" y="86" textAnchor="middle" fill="#E85D1A" fontFamily="Inter,sans-serif" fontSize="8">FUTURO</text>
        </svg>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A18]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A18]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-heading text-2xl font-extrabold text-white">
            ENGE<span className="text-[#E85D1A]">MAR</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contato"
            className="hidden sm:flex bg-[#E85D1A] hover:bg-[#C44E12] text-white px-5 py-2 rounded text-sm font-semibold transition-colors"
          >
            Solicitar orçamento
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A18] border-t border-white/10 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-white/70 hover:text-white text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-4 bg-[#E85D1A] text-white text-center py-2 rounded text-sm font-semibold"
            >
              Solicitar orçamento
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="min-h-screen bg-[#2C3035] pt-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(232,93,26,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(232,93,26,0.08) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="max-w-[1160px] mx-auto px-6 py-20 lg:py-28 relative grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-[#E85D1A]/15 border border-[#E85D1A]/35 text-[#F5894E] px-3 py-1.5 text-xs font-semibold tracking-wider uppercase mb-6 rounded-sm">
              <ChevronRight className="w-3 h-3" />
              Engenharia em pré-moldado
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-none text-white mb-5">
              Pavilhões industriais que{' '}
              <span className="text-[#E85D1A] block mt-1">duram décadas.</span>
            </h1>

            <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-md">
              Estruturas pré-moldadas de concreto para galpões, armazéns e centros logísticos. Do projeto executivo à entrega com chave na mão — mais rápido, mais sólido, mais econômico.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contato"
                className="bg-[#E85D1A] hover:bg-[#C44E12] text-white px-6 py-3 rounded font-semibold transition-colors"
              >
                Solicitar orçamento grátis
              </a>
              <a
                href="#processo"
                className="border border-white/25 hover:border-white/50 text-white/80 hover:text-white px-6 py-3 rounded font-medium transition-colors"
              >
                Ver como funciona
              </a>
            </div>
          </div>

          <div className="animate-slide-in-right hidden lg:block">
            <div className="bg-white/4 border border-white/10 rounded-lg p-6">
              <svg viewBox="0 0 440 260" fill="none" className="w-full h-auto">
                <rect x="20" y="210" width="400" height="8" fill="#3A3F45" rx="2"/>
                <rect x="20" y="80" width="14" height="130" fill="#3A3F45"/>
                <rect x="406" y="80" width="14" height="130" fill="#3A3F45"/>
                <rect x="88" y="90" width="10" height="120" fill="#4A4F55"/>
                <rect x="160" y="90" width="10" height="120" fill="#4A4F55"/>
                <rect x="232" y="90" width="10" height="120" fill="#4A4F55"/>
                <rect x="304" y="90" width="10" height="120" fill="#4A4F55"/>
                <rect x="376" y="90" width="10" height="120" fill="#4A4F55"/>
                <rect x="20" y="80" width="400" height="12" fill="#2C3035"/>
                <polygon points="220,20 20,80 420,80" fill="#2C3035" stroke="#E85D1A" strokeWidth="1.5"/>
                <circle cx="220" cy="20" r="5" fill="#E85D1A"/>
                <line x1="120" y1="50" x2="120" y2="80" stroke="#E85D1A" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
                <line x1="220" y1="20" x2="220" y2="80" stroke="#E85D1A" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
                <line x1="320" y1="50" x2="320" y2="80" stroke="#E85D1A" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
                <rect x="180" y="150" width="80" height="60" fill="#1E2226" stroke="#4A4F55" strokeWidth="1.5"/>
                <line x1="220" y1="150" x2="220" y2="210" stroke="#4A4F55" strokeWidth="1"/>
                <rect x="50" y="115" width="50" height="35" fill="#1E2226" stroke="#4A4F55" strokeWidth="1.5"/>
                <rect x="340" y="115" width="50" height="35" fill="#1E2226" stroke="#4A4F55" strokeWidth="1.5"/>
                <text x="220" y="248" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontFamily="Inter" fontSize="9" fontWeight="500">PLANTA ESQUEMÁTICA — PAVILHÃO INDUSTRIAL</text>
                <line x1="20" y1="228" x2="420" y2="228" stroke="rgba(232,93,26,0.4)" strokeWidth="0.75"/>
                <text x="220" y="240" textAnchor="middle" fill="#E85D1A" fontFamily="Inter" fontSize="8">até 60 m</text>
              </svg>

              <div className="flex gap-3 mt-5">
                <div className="flex-1 bg-white/6 border border-white/10 rounded p-3 text-center">
                  <span className="font-heading text-2xl font-bold text-[#E85D1A] block">30%</span>
                  <span className="text-white/50 text-xs uppercase tracking-wider">mais rápido</span>
                </div>
                <div className="flex-1 bg-white/6 border border-white/10 rounded p-3 text-center">
                  <span className="font-heading text-2xl font-bold text-[#E85D1A] block">50+</span>
                  <span className="text-white/50 text-xs uppercase tracking-wider">anos de vida útil</span>
                </div>
                <div className="flex-1 bg-white/6 border border-white/10 rounded p-3 text-center">
                  <span className="font-heading text-2xl font-bold text-[#E85D1A] block">300+</span>
                  <span className="text-white/50 text-xs uppercase tracking-wider">obras entregues</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-[#F2F0EC] border-y border-[rgba(44,48,53,0.12)] py-5 px-6">
        <div className="max-w-[1160px] mx-auto flex items-center gap-6 flex-wrap">
          <span className="text-xs font-semibold tracking-wider uppercase text-[#8A8A82] whitespace-nowrap">
            Clientes que confiam:
          </span>
          <div className="flex items-center gap-4 flex-wrap">
            {clientLogos.map((logo) => (
              <span key={logo} className="font-heading text-sm font-bold tracking-wide text-[#8A8A82]/65">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <section id="produtos" className="py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">
            O que construímos
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-4">
            Estruturas para cada<br />necessidade industrial
          </h2>
          <p className="text-lg text-[#5C5C58] max-w-md leading-relaxed mb-10">
            Desenvolvemos projetos sob medida com concreto pré-moldado de alta resistência. Cada estrutura é calculada pela nossa equipe de engenharia.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.title} className="border border-[rgba(44,48,53,0.12)] rounded-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className={`h-40 flex items-center justify-center ${product.thumb === 'warehouse' ? 'bg-[#EEF4EA]' : product.thumb === 'logistics' ? 'bg-[#EAF0F6]' : product.thumb === 'expansion' ? 'bg-[#F5F0EB]' : 'bg-[#F2F0EC]'}`}>
                  <ProductThumb type={product.thumb} />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-bold mb-2">{product.title}</h3>
                  <p className="text-sm text-[#5C5C58] leading-relaxed mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-semibold tracking-wider uppercase text-[#E85D1A] bg-[#E85D1A]/8 border border-[#E85D1A]/20 px-2 py-0.5 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="processo" className="py-20 bg-[#FAFAF8]">
        <div className="max-w-[1160px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">
            Como funciona
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-4">
            Do briefing à entrega<br />em 5 etapas
          </h2>
          <p className="text-lg text-[#5C5C58] max-w-md leading-relaxed mb-10">
            Processo claro, prazos cumpridos e um interlocutor único do início ao fim. Sem surpresas.
          </p>

          <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-6 relative">
            <div className="hidden lg:block absolute top-8 left-8 right-8 h-px bg-[rgba(44,48,53,0.12)]" />
            {processSteps.map((step, idx) => (
              <div key={step.num} className="relative">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-heading text-xl font-extrabold mb-5 border-4 border-[#FAFAF8] ${idx === 0 ? 'bg-[#E85D1A]' : 'bg-[#2C3035]'} text-white relative z-10`}>
                  {step.num}
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-[#5C5C58] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-20 bg-[#2C3035]">
        <div className="max-w-[1160px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">
            Por que Engemar
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Engenharia que não<br />cede em qualidade
          </h2>
          <p className="text-lg text-white/60 max-w-md leading-relaxed mb-10">
            Cada decisão de projeto equilibra custo, prazo e durabilidade. É o que nos diferencia de estruturas metálicas e da construção convencional.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {diferenciais.map((dif) => (
              <div key={dif.title} className="bg-white/5 border border-white/10 rounded-md p-6">
                <div className="w-12 h-12 rounded bg-[#E85D1A]/15 border border-[#E85D1A]/25 flex items-center justify-center mb-4">
                  <dif.icon className="w-6 h-6 text-[#E85D1A]" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2">{dif.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{dif.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-[#E85D1A]">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <span className="font-heading text-4xl lg:text-5xl font-extrabold text-white block">{m.value}</span>
                <span className="text-sm text-white/75 mt-1 block">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-20 bg-[#F2F0EC]">
        <div className="max-w-[1160px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">
            Quem já construiu
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-10">
            O que nossos clientes<br />dizem sobre nós
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white border border-[rgba(44,48,53,0.12)] rounded-md p-6">
                <div className="text-[#E85D1A] text-base tracking-wider mb-4">
                  {'★★★★★'}
                </div>
                <p className="text-[#1A1A18] leading-relaxed italic text-sm mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#2C3035] flex items-center justify-center font-heading font-bold text-white text-sm">
                    {t.author.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <span className="block font-semibold text-sm">{t.author}</span>
                    <span className="text-xs text-[#5C5C58]">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A] mb-3">
            Dúvidas frequentes
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#1A1A18] mb-10">
            Perguntas que chegam<br />antes do orçamento
          </h2>

          <div className="max-w-2xl">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`border-b border-[rgba(44,48,53,0.12)] py-5 ${idx === 0 ? 'border-t' : ''}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center font-heading text-lg font-bold text-left"
                >
                  {faq.q}
                  {openFaq === idx ? (
                    <Minus className="w-5 h-5 text-[#E85D1A] flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#E85D1A] flex-shrink-0" />
                  )}
                </button>
                <div className={`faq-content ${openFaq === idx ? 'open' : ''}`}>
                  <div className="text-sm text-[#5C5C58] leading-relaxed pt-3">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contato" className="py-24 bg-[#2C3035] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(232,93,26,0.18),transparent)]" />
        <div className="max-w-2xl mx-auto px-6 relative text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E85D1A]/90 mb-3">
            Vamos começar
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Solicite seu orçamento<br />sem compromisso
          </h2>
          <p className="text-white/60 mb-10">
            Preencha o formulário e nosso engenheiro entra em contato em até 24 horas com uma análise preliminar gratuita.
          </p>

          {formSubmitted ? (
            <div className="bg-[#2C3035] text-white py-4 px-6 rounded font-semibold">
              Enviado! Entraremos em contato em breve.
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="grid sm:grid-cols-2 gap-4 text-left">
              <input
                type="text"
                placeholder="Nome completo"
                required
                className="w-full px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm placeholder:text-white/35 focus:border-[#E85D1A] outline-none transition-colors"
              />
              <input
                type="text"
                placeholder="Empresa"
                className="w-full px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm placeholder:text-white/35 focus:border-[#E85D1A] outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="WhatsApp"
                required
                className="w-full px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm placeholder:text-white/35 focus:border-[#E85D1A] outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="E-mail"
                required
                className="w-full px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm placeholder:text-white/35 focus:border-[#E85D1A] outline-none transition-colors"
              />
              <select
                required
                className="w-full sm:col-span-2 px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm focus:border-[#E85D1A] outline-none transition-colors"
              >
                <option value="" className="bg-[#2C3035]">Tipo de estrutura</option>
                <option className="bg-[#2C3035]">Galpão industrial</option>
                <option className="bg-[#2C3035]">Armazém / câmara fria</option>
                <option className="bg-[#2C3035]">Centro de distribuição</option>
                <option className="bg-[#2C3035]">Expansão de estrutura existente</option>
                <option className="bg-[#2C3035]">Outro</option>
              </select>
              <input
                type="text"
                placeholder="Área aproximada (m²) e cidade do terreno"
                className="w-full sm:col-span-2 px-4 py-3 rounded bg-white/7 border border-white/15 text-white text-sm placeholder:text-white/35 focus:border-[#E85D1A] outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full sm:col-span-2 bg-[#E85D1A] hover:bg-[#C44E12] text-white py-3 rounded font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Solicitar orçamento grátis <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="mt-5 text-xs text-white/30">
            Seus dados são confidenciais e não serão compartilhados com terceiros.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] py-12 px-6">
        <div className="max-w-[1160px] mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div>
              <a href="#" className="font-heading text-xl font-extrabold text-white mb-3 block">
                ENGE<span className="text-[#E85D1A]">MAR</span>
              </a>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                Soluções em pavilhões pré-moldados de concreto para a indústria brasileira. Engenharia, fabricação e montagem com responsabilidade técnica própria.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white/85 mb-4">Produtos</h4>
              <ul className="space-y-2">
                <li><a href="#produtos" className="text-sm text-white/50 hover:text-white/85 transition-colors">Galpões industriais</a></li>
                <li><a href="#produtos" className="text-sm text-white/50 hover:text-white/85 transition-colors">Armazéns</a></li>
                <li><a href="#produtos" className="text-sm text-white/50 hover:text-white/85 transition-colors">CD logístico</a></li>
                <li><a href="#produtos" className="text-sm text-white/50 hover:text-white/85 transition-colors">Expansão modular</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white/85 mb-4">Empresa</h4>
              <ul className="space-y-2">
                <li><a href="#diferenciais" className="text-sm text-white/50 hover:text-white/85 transition-colors">Diferenciais</a></li>
                <li><a href="#processo" className="text-sm text-white/50 hover:text-white/85 transition-colors">Como funciona</a></li>
                <li><a href="#depoimentos" className="text-sm text-white/50 hover:text-white/85 transition-colors">Clientes</a></li>
                <li><a href="#faq" className="text-sm text-white/50 hover:text-white/85 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white/85 mb-4">Contato</h4>
              <ul className="space-y-2">
                <li><a href="tel:+554130000000" className="text-sm text-white/50 hover:text-white/85 transition-colors">(41) 3000-0000</a></li>
                <li><a href="mailto:comercial@engemar.com.br" className="text-sm text-white/50 hover:text-white/85 transition-colors">comercial@engemar.com.br</a></li>
                <li><span className="text-sm text-white/50">Curitiba, PR</span></li>
                <li><a href="#contato" className="text-sm text-white/50 hover:text-white/85 transition-colors">Solicitar orçamento</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-white/50">© 2025 Engemar. Todos os direitos reservados.</span>
            <span className="text-xs bg-white/6 px-3 py-1 rounded text-white/40">CREA-PR 000.000-0</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/5541300000000?text=Olá,%20quero%20solicitar%20um%20orçamento%20de%20pavilhão%20pré-moldado."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-7 right-7 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50 animate-pulse-glow"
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
