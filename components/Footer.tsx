import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Footer: React.FC = () => {
  const { data } = useStore();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
  ];

  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 pb-16">
          <div className="space-y-4 max-w-sm">
            <h3 className="text-xl font-bold text-primary">{data.profile.name}</h3>
            <p className="text-text-muted text-sm font-light leading-relaxed">
              Global catalyst driving process optimization, rigor, and deployment with a focus on sustainability.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {navItems.map(item => (
              <button 
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-xs font-bold uppercase tracking-widest text-text-muted hover:text-primary transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            {data.profile.socials.linkedin && (
              <a href={data.profile.socials.linkedin} target="_blank" className="p-3 bg-gray-50 rounded-full text-text-muted hover:text-primary transition-all">
                <Linkedin size={18} />
              </a>
            )}
            {data.profile.socials.github && (
              <a href={data.profile.socials.github} target="_blank" className="p-3 bg-gray-50 rounded-full text-text-muted hover:text-primary transition-all">
                <Github size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-muted">
            &copy; {new Date().getFullYear()} {data.profile.name}.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center text-[11px] font-bold uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-opacity"
          >
            Back to Top <ArrowUp size={14} className="ml-2" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;