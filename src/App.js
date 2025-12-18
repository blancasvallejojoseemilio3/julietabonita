import React, { useState, useEffect } from 'react';
import { 
  Code, 
  Terminal, 
  Cpu, 
  Award, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Mail, 
  ChevronDown, 
  Layers, 
  MousePointer, 
  Eye,
  Menu,
  X,
  Globe,
  Database,
  Smartphone,
  Layout
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detectar scroll para efectos de navegación
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const certifications = [
    { name: "Cisco Certified", org: "Cisco Systems", icon: <Cpu className="w-8 h-8" />, color: "from-blue-500 to-cyan-400" },
    { name: "Microsoft Technology", org: "Microsoft", icon: <Terminal className="w-8 h-8" />, color: "from-blue-600 to-indigo-500" },
    { name: "Adobe Certified", org: "Adobe Creative Cloud", icon: <Eye className="w-8 h-8" />, color: "from-red-500 to-orange-500" },
    { name: "ICC Certification", org: "Intl Code Council", icon: <Award className="w-8 h-8" />, color: "from-yellow-500 to-amber-500" }
  ];

  // SECCIÓN DE PROYECTOS
  const projects = [
    { 
      title: "Red neuronal", 
      desc: "Red neuronal elaborada con Google Colab.",
      icon: <Globe className="w-6 h-6" />,
      link: "https://colab.research.google.com/drive/1XnkGTKSNLzjYuyuyqKp4W2fv4gsvWOkB?usp=sharing" 
    },
    { 
      title: "AI Julieta", 
      desc: "Es una inteligencia artificial para los estudiantes de ingenieria en sistemas.",
      icon: <Smartphone className="w-6 h-6" />,
      link: "https://gemini.google.com/share/84dbdec0e250" 
    },
    { 
      title: "Base de Datos", 
      desc: "Optimización SQL y NoSQL.",
      icon: <Database className="w-6 h-6" />,
      link: "https://google.com" 
    },
    { 
      title: "Diseño UI/UX", 
      desc: "Prototipado de alta fidelidad.",
      icon: <Layout className="w-6 h-6" />,
      link: "https://google.com" 
    },
    { 
      title: "Algoritmos", 
      desc: "Soluciones lógicas complejas.",
      icon: <Terminal className="w-6 h-6" />,
      link: "https://google.com" 
    },
    { 
      title: "Seguridad", 
      desc: "Implementación de protocolos seguros.",
      icon: <Cpu className="w-6 h-6" />,
      link: "https://google.com" 
    },
    { 
      title: "E-Commerce", 
      desc: "Tienda en línea completa.",
      icon: <Layers className="w-6 h-6" />,
      link: "https://google.com" 
    },
    { 
      title: "Arte Digital", 
      desc: "Fusión de código y creatividad visual.",
      icon: <Eye className="w-6 h-6" />,
      link: "https://google.com" 
    }
  ];

  const Logo = () => (
    <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollTo('inicio')}>
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 bg-pink-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
        <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-xl flex items-center justify-center overflow-hidden group-hover:border-pink-500/50 transition-colors duration-300">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-pink-500" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5v12a4 4 0 0 1-4 4h-2" />
            <path d="M9 5h6" />
            <circle cx="18" cy="19" r="2" className="fill-current stroke-none" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <span className="font-bold text-lg leading-none tracking-tight text-white group-hover:text-pink-100 transition-colors">
          Jeronimo
        </span>
        <span className="text-[10px] font-bold tracking-[0.2em] text-pink-500 uppercase">
          Guzman
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-pink-500 selection:text-white">
      
      {/* Navegación */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md border-b border-pink-500/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Logo />
          <div className="hidden md:flex gap-8 items-center text-sm font-medium">
            {['Inicio', 'Proyectos', 'Certificaciones', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="hover:text-pink-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-pink-500/20 p-4 flex flex-col gap-4 shadow-2xl">
            {['Inicio', 'Proyectos', 'Certificaciones', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-left py-2 px-4 hover:bg-pink-500/10 rounded-lg text-pink-400"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-600/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-sm font-medium mb-8 animate-fade-in-up">
            Ingeniero en Sistemas Computacionales
          </div>
          
          {/* --- FOTO DE PERFIL CON MARCO Y ANIMACIÓN --- */}
          <div className="relative w-48 h-48 mx-auto mb-8 group">
            {/* Efecto de resplandor (Glow) animado */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-600 to-purple-600 rounded-full blur-2xl opacity-40 group-hover:opacity-60 animate-pulse transition-opacity duration-500"></div>
            
            {/* Contenedor del marco decorativo */}
            <div className="relative w-full h-full rounded-full p-[4px] bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-500 shadow-2xl shadow-pink-500/20">
              {/* IMAGEN DE PERFIL - CAMBIA EL SRC POR TU FOTO */}
              <img 
                src="/yo.jpeg"
                alt="Jeronimo Guzman" 
                className="w-full h-full rounded-full object-cover border-4 border-slate-900 transition-transform duration-500 group-hover:scale-[1.02]" 
              />
            </div>
          </div>
          {/* ------------------------------------------ */}

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-500 to-purple-500">Jeronimo Guzman Julieta</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Tengo 18 años y actualmente soy estudiante en la UNIREM. Este portafolio es el punto de partida de un proyecto personal para futuras creaciones, donde busco fusionar la lógica de la ingeniería con mi verdadera pasión: el arte.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={() => scrollTo('certificaciones')} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-full font-bold transition-all duration-300 w-full sm:w-auto">
              Ver Credenciales
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* SECCIÓN DE PROYECTOS */}
      <section id="proyectos" className="py-24 bg-slate-800/50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Mis Proyectos</h2>
            <div className="h-1 w-20 bg-pink-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-400">Una colección de mis trabajos técnicos y creativos.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((item, idx) => (
              <a 
                href={item.link}
                key={idx} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-6 bg-slate-900 rounded-2xl border border-white/5 hover:border-pink-500/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-pink-500/10 flex flex-col items-center text-center cursor-pointer"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-pink-500 transition-colors duration-300 text-pink-400 group-hover:text-white">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-white group-hover:text-pink-400 transition-colors">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-4 text-xs font-bold text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                  Ver Proyecto &rarr;
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Certificaciones */}
      <section id="certificaciones" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-4xl font-bold mb-2">Certificaciones Tecnológicas</h2>
              <p className="text-slate-400">Validación profesional y estándares internacionales.</p>
            </div>
            <div className="px-4 py-2 bg-pink-500/10 border border-pink-500/20 rounded-lg text-pink-400 text-sm font-mono">
              &lt;Certified /&gt;
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="relative group overflow-hidden bg-slate-800 p-1 rounded-2xl">
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative h-full bg-slate-900 rounded-xl p-8 flex flex-col items-center text-center transition-transform duration-300 group-hover:scale-[0.98]">
                  <div className="mb-6 p-4 bg-slate-800 rounded-full text-slate-200 group-hover:text-white group-hover:bg-white/10 transition-colors">
                    {cert.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                  <p className="text-sm text-slate-500 group-hover:text-slate-300">{cert.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-rose-500 rounded-2xl mx-auto flex items-center justify-center mb-8 shadow-lg shadow-pink-500/20 rotate-3 hover:rotate-6 transition-transform">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-4xl font-bold mb-8">Trabajemos Juntos</h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto">
            Estoy listo para aplicar ingeniería de sistemas y diseño centrado en el usuario a tu próximo proyecto.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-800/50">
        <p>© 2024 Jeronimo Guzman Julieta. Todos los derechos reservados.</p>
        <p className="mt-2 text-xs">Diseñado bajo principios de Norman, Garrett & Semiótica.</p>
      </footer>
    </div>
  );
}