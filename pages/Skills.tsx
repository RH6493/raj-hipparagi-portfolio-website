import React from 'react';
import { useStore } from '../context/StoreContext';
import { Users, Target, Lightbulb, Code, Layout, Globe, Briefcase } from 'lucide-react';

const Skills: React.FC = () => {
  const { data } = useStore();
  
  const getCategoryIcon = (category: string) => {
    const c = category.toLowerCase();
    if (c.includes('management') || c.includes('lead') || c.includes('team')) return <Users size={24} />;
    if (c.includes('strategy') || c.includes('business')) return <Target size={24} />;
    if (c.includes('tech') || c.includes('tool')) return <Code size={24} />;
    if (c.includes('soft')) return <Lightbulb size={24} />;
    if (c.includes('lang')) return <Globe size={24} />;
    return <Briefcase size={24} />;
  };

  const categories = Array.from(new Set(data.skills.map(s => s.category)));

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary/60">Expertise</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-primary">Skills & Proficiencies</h3>
        <p className="text-text-muted max-w-2xl mx-auto text-lg">
          Bridging technical analysis with strategic leadership and intercultural management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map(category => {
          const skills = data.skills.filter(s => s.category === category);
          return (
            <div key={category} className="bg-white p-10 rounded-[2rem] border border-gray-100 hover:border-primary/10 hover:shadow-soft transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {getCategoryIcon(category)}
              </div>
              <h4 className="text-xl font-bold text-text mb-8">{category}</h4>
              <div className="space-y-6">
                {skills.map(skill => (
                  <div key={skill.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-text">{skill.name}</span>
                      <span className="text-text-muted font-mono">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-1000 ease-out"
                        style={{ width: `${skill.proficiency}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;