import React from 'react';
import { useStore } from '../context/StoreContext';
import { Calendar, MapPin, Briefcase, Building } from 'lucide-react';

const Experience: React.FC = () => {
  const { data } = useStore();
  const work = data.experiences.filter(exp => exp.type === 'Work');

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-12">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary/60">Career</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-primary">Professional Journey</h3>
      </div>

      <div className="space-y-12">
        {work.map((exp) => (
          <div key={exp.id} className="group relative">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-soft transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/5 rounded-lg text-primary">
                      <Briefcase size={20} />
                    </div>
                    <h3 className="text-2xl font-bold text-text group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="flex items-center text-lg text-text-muted font-medium ml-1">
                    <Building size={16} className="mr-2 text-primary/60" />
                    {exp.organization}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:text-right">
                  <div className="space-y-1">
                    <div className="flex items-center text-sm font-bold text-primary uppercase tracking-widest lg:justify-end">
                      <Calendar size={14} className="mr-2" />
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </div>
                    <div className="flex items-center text-xs font-bold text-text-muted uppercase tracking-[0.2em] lg:justify-end">
                      <MapPin size={12} className="mr-1.5" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {exp.description.map((point, idx) => {
                  const isHeader = point.startsWith('### ');
                  const content = isHeader ? point.replace('### ', '') : point;

                  if (isHeader) {
                    return (
                      <div key={idx} className="col-span-1 md:col-span-2 mt-4 first:mt-0">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-primary border-b border-gray-100 pb-2 mb-4">
                          {content}
                        </h4>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="flex items-start text-text-muted leading-relaxed group/item">
                      <div className="mt-1.5 mr-3 w-1.5 h-1.5 rounded-full bg-primary/20 shrink-0 transition-colors group-hover/item:bg-primary"></div>
                      <span className="text-[15px]">{content}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;