
import React, { useState, useEffect } from 'react';
import { DATA } from './constants';
import GridCard from './components/GridCard';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 80;
        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.add('active');
        }
      });

      const sections = ['work', 'experience', 'about', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveNav(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFEFE] text-[#1A1C1E] selection:bg-sky-100 selection:text-sky-700">
      {/* Dynamic Nav */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-sky-100 py-3 md:py-4' : 'py-6 md:py-10'}`}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-16 flex justify-between items-center">
          <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="display-font font-extrabold text-xl md:text-2xl tracking-tighter leading-none hover:text-sky-500 transition-colors">
              {DATA.firstName}<span className="text-sky-400">.</span>
            </span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-slate-400 mt-1.5 font-bold">Systems Architect</span>
          </div>
          <div className="hidden lg:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">
            {['work', 'experience', 'about', 'contact'].map(item => (
              <button 
                key={item}
                onClick={() => scrollTo(item)}
                className={`hover:text-sky-500 transition-all relative py-2 ${activeNav === item ? 'text-sky-600' : ''}`}
              >
                {item}
                {activeNav === item && <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-sky-300 rounded-full"></span>}
              </button>
            ))}
          </div>
          <button 
            onClick={() => scrollTo('contact')}
            className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] bg-slate-900 text-white px-5 md:px-8 py-2.5 md:py-3 font-bold hover:bg-sky-500 transition-all rounded-full shadow-lg shadow-sky-100"
          >
            Inquiry
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 pt-32 md:pt-48 pb-16 md:pb-32">
        <section className="grid grid-cols-12 gap-px bg-sky-50 border border-sky-100 mb-24 md:mb-40 overflow-hidden relative shadow-2xl shadow-sky-50/50 rounded-2xl">
          <div className="col-span-12 lg:col-span-9 p-8 md:p-24 bg-white reveal stagger-1">
            <div className="inline-flex items-center gap-4 mb-10">
              <span className="h-px w-12 bg-sky-200"></span>
              <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-sky-500 font-extrabold">Engineering & Interaction</span>
            </div>
            <h1 className="display-font text-6xl md:text-9xl lg:text-[12rem] font-extrabold tracking-tighter leading-[0.8] mb-12 text-slate-900">
              CRAFTING <br /> 
              <span className="text-sky-300 italic">SYSTEMS.</span>
            </h1>
            <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-16">
              <p className="text-xl md:text-3xl text-slate-400 max-w-2xl font-light leading-snug">
                Building bridge-layer interfaces that unify <span className="text-slate-900 font-semibold underline decoration-sky-200 underline-offset-8">Quality Engineering</span> with <span className="text-slate-900 font-semibold italic">Intuitive Design.</span>
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-3 p-8 md:p-12 bg-[#FBFCFD] flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-sky-100 reveal stagger-2">
            <div className="space-y-10">
              <div className="group cursor-default">
                <span className="block text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-slate-400 mb-2 group-hover:text-sky-500 transition-colors">Current Post</span>
                <span className="text-lg md:text-xl font-bold leading-tight text-slate-800">Quality Engineer <br/> @ Nordex India</span>
              </div>
              <div className="group cursor-default">
                <span className="block text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-slate-400 mb-2 group-hover:text-sky-500 transition-colors">Focus</span>
                <span className="text-lg md:text-xl font-bold leading-tight text-slate-700">Systems Reliability & Experience Architecture</span>
              </div>
              <button 
                onClick={() => scrollTo('work')}
                className="w-full flex items-center justify-between group bg-white border border-sky-100 px-6 py-5 md:px-10 md:py-8 text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-extrabold hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-500 shadow-sm"
              >
                View Work
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="group-hover:translate-x-2 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="mb-24 md:mb-48 reveal">
          <div className="grid grid-cols-12 gap-8 md:gap-12">
            <div className="col-span-12 lg:col-span-4">
              <h2 className="display-font text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase">My Approach</h2>
              <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed">
                As a designer with an engineering heart, my process is rooted in testing, validation, and extreme precision.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {DATA.philosophy.map((item, idx) => (
                <div key={idx} className="p-8 bg-sky-50/50 border border-sky-100 rounded-xl hover:bg-white hover:shadow-xl hover:shadow-sky-100 transition-all duration-500">
                  <span className="text-sky-500 font-mono text-sm block mb-4">0{idx + 1}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="work" className="mb-24 md:mb-48">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 reveal">
            <div>
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-slate-400 mb-3 block font-bold">Case Studies</span>
              <h2 className="display-font text-5xl md:text-7xl font-black text-slate-900 uppercase leading-none">THE ARCHIVE</h2>
            </div>
            <div className="h-px bg-sky-100 flex-grow mx-8 hidden lg:block mb-4"></div>
            <p className="text-slate-400 max-w-xs text-sm font-light leading-relaxed">
              Curating solutions that traverse the boundary between digital interfaces and industrial engineering.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-8 md:gap-10">
            {DATA.projects.map((project, idx) => (
              <GridCard 
                key={project.id} 
                span={idx === 0 ? "col-span-12 lg:col-span-8" : "col-span-12 md:col-span-6 lg:col-span-4"}
                className="group p-0 overflow-hidden shadow-2xl shadow-slate-100 rounded-2xl border-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
                   <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1s] grayscale group-hover:grayscale-0"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity"></div>
                   <div className="absolute top-6 left-6 md:top-8 md:left-8 bg-white/80 backdrop-blur-xl border border-white px-5 py-2 text-[9px] uppercase tracking-[0.3em] font-black text-slate-800 rounded-full">
                    {project.category}
                   </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-between flex-grow bg-white">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="display-font text-3xl md:text-4xl font-black text-slate-900 group-hover:text-sky-500 transition-colors leading-tight">{project.title}</h3>
                    <span className="text-sky-300 text-sm font-mono mt-3 font-bold">{project.year}</span>
                  </div>
                  <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-10 font-light max-w-xl">{project.description}</p>
                  <button className="text-[10px] uppercase tracking-[0.4em] font-black flex items-center gap-4 group-hover:gap-8 transition-all text-slate-400 group-hover:text-sky-500">
                    Explore Details
                    <span className="h-px w-10 md:w-16 bg-sky-100 group-hover:bg-sky-400 transition-all"></span>
                  </button>
                </div>
              </GridCard>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="mb-24 md:mb-48">
          <div className="grid grid-cols-12 gap-px bg-sky-50 border border-sky-100 rounded-2xl overflow-hidden shadow-2xl shadow-sky-50/50">
            <div className="col-span-12 lg:col-span-4 p-10 md:p-20 bg-white reveal stagger-1">
              <h3 className="display-font text-[10px] uppercase tracking-[0.4em] text-sky-500 font-black mb-12">BIOGRAPHY</h3>
              <p className="text-2xl md:text-4xl font-light text-slate-800 leading-[1.3] mb-12">
                A designer who speaks the language of <span className="text-sky-400 font-black italic">Quality.</span>
              </p>
              <p className="text-slate-400 text-lg font-light leading-relaxed mb-16">
                Bridging Electronic & Communication Engineering with Digital Experience. My methodology centers on precision, scalability, and robust testing frameworks.
              </p>
              <div className="space-y-10">
                <div className="group">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 block mb-3 group-hover:text-sky-500 transition-colors font-bold">Education</span>
                  <p className="text-lg font-black tracking-tight text-slate-900 uppercase">B.E. ECE</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Dr. M.G.R. Educational Institute</p>
                </div>
                <div className="group">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 block mb-3 group-hover:text-sky-500 transition-colors font-bold">Core DNA</span>
                  <p className="text-lg font-black tracking-tight text-slate-900 uppercase">System Reliability</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Industrial Quality Control</p>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-8 p-10 md:p-20 bg-[#FBFCFD] border-t lg:border-t-0 lg:border-l border-sky-50 reveal stagger-2">
              <h3 className="display-font text-[10px] uppercase tracking-[0.4em] text-sky-500 font-black mb-16">HISTORY</h3>
              <div className="space-y-24">
                {DATA.experiences.map((exp, idx) => (
                  <div key={idx} className="group relative">
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-8">
                      <div className="relative">
                        <div className="absolute -left-10 md:-left-12 top-4 h-2 w-2 bg-sky-300 rounded-full opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100 shadow-[0_0_15px_rgba(125,211,252,0.8)]"></div>
                        <h4 className="display-font text-3xl md:text-5xl font-black text-slate-900 group-hover:text-sky-600 transition-colors leading-none mb-3">{exp.role}</h4>
                        <p className="text-sm md:text-base text-slate-400 uppercase tracking-[0.2em] font-black">{exp.company}</p>
                      </div>
                      <span className="text-[11px] font-mono text-sky-300 uppercase tracking-widest mt-4 md:mt-2 font-bold">{exp.duration}</span>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                      {exp.points.map((point, i) => (
                        <li key={i} className="text-sm text-slate-500 flex gap-4 leading-relaxed group-hover:text-slate-800 transition-colors font-light">
                          <span className="text-sky-200 mt-1 shrink-0 font-bold">/</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="about" className="mb-24 md:mb-48">
          <div className="flex items-baseline gap-6 mb-16 reveal">
            <h2 className="display-font text-4xl md:text-6xl font-black tracking-tight uppercase text-slate-900 leading-none">CAPABILITIES</h2>
            <div className="h-[2px] bg-sky-100 flex-grow"></div>
          </div>
          
          <div className="grid grid-cols-12 gap-8 md:gap-10">
            {DATA.skillCategories.map((cat, idx) => (
              <GridCard key={idx} title={cat.title} span="col-span-12 md:col-span-4" delay={`stagger-${idx+1}`} className="shadow-none border-sky-100">
                <div className="flex flex-col gap-6">
                  {cat.skills.map((skill, i) => (
                    <div key={i} className="flex items-center justify-between group/skill">
                      <span className="text-base font-medium text-slate-500 group-hover/skill:text-sky-600 transition-colors">{skill}</span>
                      <div className="h-[2px] w-0 group-hover/skill:w-12 bg-sky-200 transition-all duration-500 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </GridCard>
            ))}
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-12 gap-8">
             <GridCard span="col-span-12" title="CREDENTIALS" className="bg-sky-50/20 border-sky-50">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
                   {DATA.certifications.map((cert, idx) => (
                      <div key={idx} className="group cursor-default">
                         <p className="text-[12px] font-black text-slate-800 mb-2 group-hover:text-sky-500 transition-colors leading-snug">{cert.name}</p>
                         <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">{cert.issuer}</p>
                      </div>
                   ))}
                </div>
             </GridCard>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 md:py-40 reveal">
          <div className="grid grid-cols-12 gap-px bg-sky-100 border border-sky-100 rounded-3xl overflow-hidden shadow-2xl shadow-sky-100/50">
             <div className="col-span-12 lg:col-span-7 p-10 md:p-24 bg-white">
                <div className="inline-block px-4 py-1.5 bg-sky-50 rounded-full text-[10px] uppercase tracking-[0.4em] text-sky-500 font-black mb-12">
                   Open for Collaborations
                </div>
                <h2 className="display-font text-5xl md:text-9xl font-black tracking-tighter mb-16 leading-[0.8] text-slate-900">
                   START A <br />
                   <span className="text-sky-300 underline decoration-sky-100 underline-offset-[20px]">DIALOGUE.</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-20 border-t border-sky-50">
                   <div className="space-y-8">
                      <span className="block text-[10px] uppercase tracking-[0.4em] text-slate-400 font-black">Find Me Online</span>
                      <div className="flex flex-col gap-6">
                         <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-slate-800 hover:text-sky-500 transition-all flex items-center gap-4 group">
                            LinkedIn
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all">
                               <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                         </a>
                         <a href="#" className="text-2xl font-bold text-slate-800 hover:text-sky-500 transition-all flex items-center gap-4 group">
                            Dribbble
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all">
                               <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                         </a>
                      </div>
                   </div>
                   <div className="space-y-8">
                      <span className="block text-[10px] uppercase tracking-[0.4em] text-slate-400 font-black">Email Identity</span>
                      <a href={`mailto:${DATA.email}`} className="text-xl md:text-2xl font-light text-slate-700 hover:text-sky-500 transition-all block break-all group">
                         {DATA.email}
                      </a>
                   </div>
                </div>
             </div>
             
             <div className="col-span-12 lg:col-span-5 p-10 md:p-24 bg-[#FBFCFD] border-t lg:border-t-0 lg:border-l border-sky-100">
                <form className="space-y-12 md:space-y-16" onSubmit={(e) => e.preventDefault()}>
                   <div className="space-y-4 group">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-slate-400 group-focus-within:text-sky-500 transition-colors font-black">Who are you?</label>
                      <input type="text" className="w-full bg-transparent border-b-2 border-sky-50 py-4 outline-none focus:border-sky-400 transition-colors text-xl text-slate-900 font-light placeholder:text-slate-200" placeholder="Your name or company" />
                   </div>
                   <div className="space-y-4 group">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-slate-400 group-focus-within:text-sky-500 transition-colors font-black">Where can I reply?</label>
                      <input type="email" className="w-full bg-transparent border-b-2 border-sky-50 py-4 outline-none focus:border-sky-400 transition-colors text-xl text-slate-900 font-light placeholder:text-slate-200" placeholder="email@address.com" />
                   </div>
                   <div className="space-y-4 group">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-slate-400 group-focus-within:text-sky-500 transition-colors font-black">Tell me more</label>
                      <textarea className="w-full bg-transparent border-b-2 border-sky-50 py-4 outline-none focus:border-sky-400 transition-colors text-xl h-40 resize-none text-slate-900 font-light placeholder:text-slate-200" placeholder="Briefly describe your goals"></textarea>
                   </div>
                   <button className="w-full bg-slate-900 text-white text-[12px] uppercase tracking-[0.6em] font-black py-8 hover:bg-sky-500 transition-all duration-500 rounded-xl shadow-2xl shadow-sky-100 active:scale-[0.98]">
                      Send Message
                   </button>
                </form>
             </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="max-w-[1600px] mx-auto px-6 md:px-16 py-16 border-t border-sky-50 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <span className="text-slate-900 font-black">© 2025 {DATA.name}</span>
          <span className="hidden md:inline text-sky-100">/</span>
          <span className="text-center md:text-left">Engineered for Human Interaction</span>
        </div>
        <div className="flex gap-10 mt-10 md:mt-0">
           <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-sky-500 transition-colors">Jump to Top</button>
           <a href="#" className="hover:text-sky-500 transition-colors">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
