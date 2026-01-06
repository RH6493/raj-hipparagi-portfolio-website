
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
import Hobbies from './Hobbies';

const Home: React.FC = () => {
  const { data } = useStore();
  const { profile } = data;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section id="home" className="min-h-screen flex items-center pt-24 pb-12 md:pt-32 md:pb-24 overflow-hidden relative">
        {/* Subtle Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50/50 -z-10 skew-x-12 transform origin-top-right"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="flex-1 space-y-10 text-left">
              <div className="space-y-4 animate-slide-up">
                <span className="text-primary text-sm font-bold uppercase tracking-[0.2em]">
                   {profile.title}
                </span>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-text leading-[1.1] tracking-tight">
                  Hi, I'm <span className="text-primary">{profile.name.split(' ')[0]}</span>.
                </h1>
                <p className="text-xl md:text-2xl text-text-muted leading-relaxed font-light max-w-2xl">
                  {profile.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-5 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="px-10 py-4 bg-primary text-white rounded-full font-bold hover:shadow-lg hover:bg-primary/90 transition-all flex items-center"
                >
                  View My Work <ArrowRight size={18} className="ml-2" />
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="px-10 py-4 border border-gray-200 text-text rounded-full font-bold hover:bg-gray-50 transition-all"
                >
                  Learn More
                </button>
              </div>
            </div>

            <div className="flex-1 w-full max-w-lg lg:max-w-xl animate-scale-up" style={{ animationDelay: '0.3s' }}>
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] -z-10 group-hover:scale-105 transition-transform duration-500"></div>
                <div className="rounded-[1.5rem] overflow-hidden shadow-soft aspect-[4/5] bg-gray-100">
                  <img 
                    src={profile.heroImageUrl || profile.avatarUrl} 
                    alt={profile.name} 
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex absolute bottom-12 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2 text-text-muted animate-bounce">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Scroll</span>
            <ChevronDown size={20} />
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      <section id="about" className="bg-gray-50/50">
        <About />
      </section>

      <section id="skills" className="bg-white">
        <Skills />
      </section>

      <section id="experience" className="bg-gray-50/50">
        <Experience />
      </section>

      <section id="projects" className="bg-white">
        <Projects />
      </section>

      <section id="hobbies" className="bg-gray-50/50">
        <Hobbies />
      </section>

      <section id="contact" className="bg-primary text-white">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
