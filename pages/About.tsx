
import React from 'react';
import { useStore } from '../context/StoreContext';
import { MapPin, Mail, Download, Github, Linkedin, Camera, Plane, Music, Award, Laptop, Heart, Gamepad, Palette } from 'lucide-react';

const About: React.FC = () => {
  const { data } = useStore();
  const { profile, experiences } = data;

  const education = experiences.filter(exp => exp.type === 'Education');

  const getHobbyIcon = (hobby: string) => {
    const h = hobby.toLowerCase();
    if (h.includes('photo')) return <Camera size={14} />;
    if (h.includes('travel') || h.includes('plane')) return <Plane size={14} />;
    if (h.includes('cook') || h.includes('food')) return <Music size={14} />; // Using music as placeholder for rhythm/flow or change to ChefHat if available
    if (h.includes('swim') || h.includes('sport')) return <Heart size={14} />;
    if (h.includes('football') || h.includes('match')) return <Award size={14} />;
    if (h.includes('game') || h.includes('play')) return <Gamepad size={14} />;
    if (h.includes('art') || h.includes('paint') || h.includes('design')) return <Palette size={14} />;
    return <Laptop size={14} />;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Profile Info */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight text-primary">About Me</h2>
            <div className="h-1 w-20 bg-primary/20"></div>
            
            {/* Bio moved below profile card in previous prompt logic, 
                but based on current code structure it's here. 
                Applying requested layout: Bio below contact details. */}
            
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Location & Contact</h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-text-muted group">
                      <MapPin size={18} className="mr-3 text-primary/60 group-hover:text-primary transition-colors" />
                      <span className="text-sm">{profile.location}</span>
                    </div>
                    <div className="flex items-center text-text-muted group">
                      <Mail size={18} className="mr-3 text-primary/60 group-hover:text-primary transition-colors" />
                      <span className="text-sm">{profile.email}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Hobbies</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.hobbies?.map(hobby => (
                      <span key={hobby} className="inline-flex items-center px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-text-muted">
                        {getHobbyIcon(hobby)}
                        <span className="ml-2">{hobby}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                 {profile.socials.linkedin && (
                   <a href={profile.socials.linkedin} target="_blank" className="p-2.5 bg-white border border-gray-100 rounded-full text-text-muted hover:text-primary transition-all hover:shadow-sm">
                     <Linkedin size={18} />
                   </a>
                 )}
                 {profile.socials.github && (
                   <a href={profile.socials.github} target="_blank" className="p-2.5 bg-white border border-gray-100 rounded-full text-text-muted hover:text-primary transition-all hover:shadow-sm">
                     <Github size={18} />
                   </a>
                 )}
              </div>

              <div className="prose prose-slate text-lg text-text-muted leading-relaxed whitespace-pre-line border-t border-gray-100 pt-8">
                {profile.bio}
              </div>

              {profile.resumeUrl && (
                  <div className="pt-4">
                    <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-3.5 bg-primary text-white rounded-full font-bold text-sm hover:shadow-lg transition-all">
                      <Download size={16} className="mr-2" /> Download Resume
                    </a>
                  </div>
              )}
            </div>
          </div>
        </div>

        {/* Education Sidebar */}
        <div className="lg:col-span-7 space-y-10">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-soft border border-gray-100 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-primary">Education</h3>
              <div className="h-px flex-1 bg-gray-100 ml-6"></div>
            </div>

            <div className="space-y-12">
              {education.map((edu, idx) => (
                <div key={edu.id} className="relative pl-8 group">
                  <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-primary/20 border-2 border-primary transition-all group-hover:scale-125"></div>
                  {idx !== education.length - 1 && <div className="absolute left-[5px] top-4 w-px h-full bg-gray-100"></div>}
                  
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-xl font-bold text-text group-hover:text-primary transition-colors">
                        {edu.role}
                      </h4>
                      <span className="text-xs font-bold text-text-muted uppercase tracking-widest">
                        {edu.startDate} - {edu.endDate}
                      </span>
                    </div>
                    <div className="flex items-center text-primary/80 font-medium">
                       <MapPin size={14} className="mr-1.5" />
                       <span className="text-sm">{edu.organization}, {edu.location}</span>
                    </div>
                    <ul className="space-y-2">
                      {edu.description.map((point, i) => (
                        <li key={i} className="text-sm text-text-muted leading-relaxed">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
