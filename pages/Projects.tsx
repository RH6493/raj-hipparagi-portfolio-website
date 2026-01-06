import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ExternalLink, Github, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const { data } = useStore();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="space-y-4 max-w-2xl">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary/60">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-primary">Case Studies & Projects</h3>
          <p className="text-text-muted text-lg font-light">
            Highlighting strategic analysis, digital marketing, and business innovation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.projects.map(project => (
          <div 
            key={project.id} 
            className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:shadow-soft transition-all duration-500 flex flex-col cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative h-64 overflow-hidden bg-gray-50">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-all"></div>
              {project.featured && (
                <span className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-sm">
                  Featured Case
                </span>
              )}
            </div>
            <div className="p-10 flex-1 flex flex-col space-y-6">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-text group-hover:text-primary transition-colors leading-tight">
                  {project.title}
                </h3>
                <p className="text-text-muted text-[15px] leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.technologies.slice(0, 3).map(tech => (
                  <span key={tech} className="px-3 py-1 bg-gray-50 rounded-full text-[10px] font-bold uppercase tracking-widest text-text-muted">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pt-4 flex items-center text-sm font-bold text-primary group-hover:translate-x-2 transition-transform">
                Read Case Study <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-primary/20 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedProject(null)}>
          <div 
            className="bg-white rounded-[2.5rem] max-w-5xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 p-3 bg-gray-50 hover:bg-gray-100 text-text rounded-full transition-colors z-20 shadow-sm"
            >
              <X size={20} />
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              <div className="h-64 lg:h-auto bg-gray-50 relative">
                <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/10"></div>
              </div>
              
              <div className="p-10 md:p-14 space-y-10 overflow-y-auto">
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary/60">Project Details</span>
                  <h2 className="text-4xl font-bold text-text leading-tight">{selectedProject.title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-gray-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                   <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Overview</h3>
                   <p className="text-text-muted text-lg leading-relaxed font-light">
                      {selectedProject.fullDescription || selectedProject.description}
                   </p>
                </div>

                {selectedProject.skillsGained && (
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Key Outcomes</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       {selectedProject.skillsGained.map((skill, i) => (
                         <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                           <CheckCircle2 size={18} className="text-primary" />
                           <span className="text-sm font-bold text-text">{skill}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                )}

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                  {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold hover:shadow-lg transition-all">
                       <ExternalLink size={18} /> View Live Version
                    </a>
                  )}
                  {selectedProject.codeUrl && (
                    <a href={selectedProject.codeUrl} target="_blank" className="flex-1 flex items-center justify-center gap-3 px-8 py-4 border border-gray-200 text-text rounded-full font-bold hover:bg-gray-50 transition-all">
                       <Github size={18} /> Source Assets
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;