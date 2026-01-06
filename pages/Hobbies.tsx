
import React from 'react';
import { useStore } from '../context/StoreContext';
import { ExternalLink, Camera, Plane, Music, Heart, Award, Gamepad, Palette, Laptop } from 'lucide-react';

const Hobbies: React.FC = () => {
  const { data } = useStore();
  const { interestCards } = data.profile;

  const getHobbyIcon = (type: string) => {
    switch (type) {
      case 'camera': return <Camera size={32} strokeWidth={1.5} />;
      case 'plane': return <Plane size={32} strokeWidth={1.5} />;
      case 'music': return <Music size={32} strokeWidth={1.5} />;
      case 'heart': return <Heart size={32} strokeWidth={1.5} />;
      case 'award': return <Award size={32} strokeWidth={1.5} />;
      case 'gamepad': return <Gamepad size={32} strokeWidth={1.5} />;
      case 'palette': return <Palette size={32} strokeWidth={1.5} />;
      default: return <Laptop size={32} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary/60">Lifestyle</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-primary">Beyond the Desk</h3>
        <p className="text-text-muted max-w-2xl mx-auto text-lg font-light">
          A glimpse into my creative world and personal interests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {interestCards?.map((card) => (
          <div key={card.id} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-soft space-y-6 group hover:border-primary/20 transition-all duration-300">
            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
              {getHobbyIcon(card.iconType)}
            </div>
            <div className="space-y-3">
              <h4 className="text-2xl font-bold text-text">{card.title}</h4>
              <p className="text-text-muted text-base font-light leading-relaxed">
                {card.description}
              </p>
            </div>
            {card.externalUrl && (
              <a 
                href={card.externalUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center text-sm font-bold text-primary group/link"
              >
                Explore <ExternalLink size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;
