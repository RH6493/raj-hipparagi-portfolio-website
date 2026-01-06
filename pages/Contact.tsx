import React from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, MapPin, Linkedin, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  const { data } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="flex flex-col items-center text-center">
        
        <div className="space-y-12 w-full max-w-2xl">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Let's Connect.</h2>
            <p className="text-xl text-white/70 font-light mx-auto leading-relaxed">
              I'm always open to discussing new opportunities, strategic partnerships, or just exchanging ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
             <a href={`mailto:${data.profile.email}`} className="flex items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mr-6 group-hover:scale-110 transition-transform shrink-0">
                  <Mail size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Email Me</h4>
                  <p className="text-lg font-medium text-white truncate">{data.profile.email}</p>
                </div>
                <ArrowUpRight className="text-white/30 group-hover:text-white transition-colors shrink-0" />
             </a>

             {data.profile.socials.linkedin && (
                <a href={data.profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mr-6 group-hover:scale-110 transition-transform shrink-0">
                    <Linkedin size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">LinkedIn</h4>
                    <p className="text-lg font-medium text-white truncate">Professional Profile</p>
                  </div>
                  <ArrowUpRight className="text-white/30 group-hover:text-white transition-colors shrink-0" />
                </a>
             )}

             <div className="flex items-center p-8 rounded-[2rem] bg-white/5 border border-white/10 md:col-span-2">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mr-6 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Location</h4>
                  <p className="text-lg font-medium text-white">{data.profile.location}</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;