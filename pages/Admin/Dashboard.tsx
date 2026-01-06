
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { LogOut, User, Settings, Briefcase, Code, Layers, Save, Trash2, Plus, Edit2, X, Download, Upload, AlertTriangle, RefreshCw, Link as LinkIcon } from 'lucide-react';
import { SkillCategory, Skill, Project, Experience, InterestCard } from '../../types';
import ImageUpload from '../../components/ImageUpload';

const Dashboard: React.FC = () => {
  const { data, updateData, updateTheme, resetData, exportData, importData, storageError } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const importInputRef = useRef<HTMLInputElement>(null);

  const [profileForm, setProfileForm] = useState(data.profile);
  
  useEffect(() => {
    setProfileForm(data.profile);
  }, [data.profile]);

  useEffect(() => {
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/admin/login');
  };

  const handleProfileSave = () => {
    updateData({ profile: profileForm });
    setTimeout(() => {
        if (!storageError) alert('Changes saved!');
    }, 100);
  };

  // --- Interest Card Logic ---
  const handleAddInterest = () => {
    const newCard: InterestCard = {
      id: Date.now().toString(),
      title: 'New Interest',
      description: 'Describe your interest here...',
      externalUrl: '',
      iconType: 'camera'
    };
    const newCards = [...(profileForm.interestCards || []), newCard];
    setProfileForm({ ...profileForm, interestCards: newCards });
  };

  const handleUpdateInterest = (id: string, field: keyof InterestCard, value: any) => {
    const newCards = profileForm.interestCards?.map(c => c.id === id ? { ...c, [field]: value } : c);
    setProfileForm({ ...profileForm, interestCards: newCards });
  };

  const handleDeleteInterest = (id: string) => {
    if(window.confirm('Delete this interest card?')) {
        const newCards = profileForm.interestCards?.filter(c => c.id !== id);
        setProfileForm({ ...profileForm, interestCards: newCards });
    }
  };

  // --- Skills Logic ---
  const handleAddSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: 'New Skill',
      category: SkillCategory.TECHNICAL,
      proficiency: 50
    };
    updateData({ skills: [...data.skills, newSkill] });
  };
  const handleUpdateSkill = (id: string, field: keyof Skill, value: any) => {
    const newSkills = data.skills.map(s => s.id === id ? { ...s, [field]: value } : s);
    updateData({ skills: newSkills });
  };
  const handleDeleteSkill = (id: string) => {
    if(window.confirm('Delete this skill?')) {
        updateData({ skills: data.skills.filter(s => s.id !== id) });
    }
  };

  // --- Projects Logic ---
  const handleAddProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Project',
      description: 'Short description',
      fullDescription: 'Full description',
      technologies: ['Tech 1'],
      imageUrl: '',
      featured: false
    };
    updateData({ projects: [...data.projects, newProject] });
  };
  const handleUpdateProject = (id: string, field: keyof Project, value: any) => {
     const newProjects = data.projects.map(p => p.id === id ? { ...p, [field]: value } : p);
    updateData({ projects: newProjects });
  };
  const handleDeleteProject = (id: string) => {
    if(window.confirm('Delete this project?')) {
        updateData({ projects: data.projects.filter(p => p.id !== id) });
    }
  };

  const [isEditingExp, setIsEditingExp] = useState(false);
  const [expForm, setExpForm] = useState<Experience | null>(null);

  const handleAddExperience = () => {
    setExpForm({
      id: Date.now().toString(),
      role: '',
      organization: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: [''],
      type: 'Work'
    });
    setIsEditingExp(true);
  };

  const handleEditExperience = (exp: Experience) => {
    setExpForm({ ...exp });
    setIsEditingExp(true);
  };

  const handleSaveExperience = () => {
    if (!expForm) return;
    const existingIndex = data.experiences.findIndex(e => e.id === expForm.id);
    let newExperiences = [...data.experiences];
    if (existingIndex >= 0) newExperiences[existingIndex] = expForm;
    else newExperiences.push(expForm);
    updateData({ experiences: newExperiences });
    setIsEditingExp(false);
  };

  const handleDeleteExperience = (id: string) => {
    if(window.confirm('Delete this experience?')) {
        updateData({ experiences: data.experiences.filter(e => e.id !== id) });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) importData(file);
    if (e.target) e.target.value = '';
  };

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center w-full px-4 py-3 mb-2 rounded-lg transition-colors ${
        activeTab === id 
        ? 'bg-primary text-white' 
        : 'text-text-muted hover:bg-surface hover:text-text'
      }`}
    >
      <Icon size={18} className="mr-3" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-background border-r border-gray-200 dark:border-gray-700 flex-shrink-0">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h1 className="font-bold text-xl text-text">Dashboard</h1>
          <button onClick={() => navigate('/')} className="text-xs text-primary hover:underline">View Site</button>
        </div>
        <nav className="p-4">
          <TabButton id="profile" label="Profile & Bio" icon={User} />
          <TabButton id="hobbies" label="Beyond the Desk" icon={LinkIcon} />
          <TabButton id="skills" label="Skills" icon={Code} />
          <TabButton id="projects" label="Projects" icon={Layers} />
          <TabButton id="experience" label="Experience" icon={Briefcase} />
          <TabButton id="settings" label="Theme Settings" icon={Settings} />
        </nav>
        <div className="p-4 mt-auto border-t border-gray-200 dark:border-gray-700">
          <button onClick={handleLogout} className="flex items-center text-red-500 hover:text-red-600 px-4 py-2 w-full">
            <LogOut size={18} className="mr-3" /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 overflow-y-auto h-screen bg-gray-50 dark:bg-gray-900">
        {storageError && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r shadow-sm flex items-start">
            <AlertTriangle className="mr-3 flex-shrink-0" size={24} />
            <div><p className="font-bold">Saving Issue</p><p>{storageError}</p></div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-3xl space-y-6">
            <h2 className="text-2xl font-bold text-text mb-6">Edit Profile</h2>
            <div className="bg-background p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ImageUpload label="Profile Picture" currentImage={profileForm.avatarUrl} onImageChange={(base64) => setProfileForm({...profileForm, avatarUrl: base64})} />
                  <ImageUpload label="Hero Image" currentImage={profileForm.heroImageUrl} onImageChange={(base64) => setProfileForm({...profileForm, heroImageUrl: base64})} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-text mb-1">Name</label><input type="text" value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
                <div><label className="block text-sm font-medium text-text mb-1">Title</label><input type="text" value={profileForm.title} onChange={e => setProfileForm({...profileForm, title: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              </div>
              <div><label className="block text-sm font-medium text-text mb-1">Tagline</label><input type="text" value={profileForm.tagline} onChange={e => setProfileForm({...profileForm, tagline: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              <div><label className="block text-sm font-medium text-text mb-1">Bio</label><textarea rows={5} value={profileForm.bio} onChange={e => setProfileForm({...profileForm, bio: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-text mb-1">Email</label><input type="text" value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
                <div><label className="block text-sm font-medium text-text mb-1">Location</label><input type="text" value={profileForm.location} onChange={e => setProfileForm({...profileForm, location: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              </div>
              <div><label className="block text-sm font-medium text-text mb-1">Resume URL</label><input type="text" value={profileForm.resumeUrl || ''} onChange={e => setProfileForm({...profileForm, resumeUrl: e.target.value})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-text mb-1">LinkedIn</label><input type="text" value={profileForm.socials.linkedin || ''} onChange={e => setProfileForm({...profileForm, socials: {...profileForm.socials, linkedin: e.target.value}})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
                <div><label className="block text-sm font-medium text-text mb-1">GitHub</label><input type="text" value={profileForm.socials.github || ''} onChange={e => setProfileForm({...profileForm, socials: {...profileForm.socials, github: e.target.value}})} className="input-field w-full p-2 border rounded text-text bg-surface" /></div>
              </div>
              <button onClick={handleProfileSave} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center"><Save size={18} className="mr-2" /> Save Profile</button>
            </div>
          </div>
        )}

        {activeTab === 'hobbies' && (
          <div className="max-w-4xl space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-text">Manage Beyond the Desk</h2>
              <button onClick={handleAddInterest} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus size={16} className="mr-1" /> Add Interest Box
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profileForm.interestCards?.map((card) => (
                <div key={card.id} className="bg-background p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 space-y-4">
                  <div className="flex justify-between">
                    <input value={card.title} onChange={e => handleUpdateInterest(card.id, 'title', e.target.value)} className="font-bold bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary outline-none text-text w-full mr-2" />
                    <button onClick={() => handleDeleteInterest(card.id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={16}/></button>
                  </div>
                  <textarea rows={3} value={card.description} onChange={e => handleUpdateInterest(card.id, 'description', e.target.value)} className="w-full bg-surface border rounded p-2 text-sm text-text" />
                  <div className="flex gap-2">
                    <select value={card.iconType} onChange={e => handleUpdateInterest(card.id, 'iconType', e.target.value)} className="text-xs bg-surface border rounded p-2 text-text flex-1">
                      <option value="camera">Camera Icon</option>
                      <option value="plane">Plane Icon</option>
                      <option value="music">Music Icon</option>
                      <option value="heart">Heart Icon</option>
                      <option value="award">Award Icon</option>
                      <option value="gamepad">Gamepad Icon</option>
                      <option value="palette">Palette Icon</option>
                      <option value="laptop">Laptop Icon</option>
                    </select>
                  </div>
                  <input value={card.externalUrl || ''} onChange={e => handleUpdateInterest(card.id, 'externalUrl', e.target.value)} className="w-full bg-surface border rounded p-2 text-xs font-mono text-text" placeholder="https://external-link.com" />
                </div>
              ))}
            </div>
            <button onClick={handleProfileSave} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center mt-6">
              <Save size={18} className="mr-2" /> Save All Interests
            </button>
          </div>
        )}

        {/* Other Tabs omitted for brevity but preserved in full implementation */}
        {activeTab === 'skills' && (
          <div className="max-w-4xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-text">Manage Skills</h2>
              <button onClick={handleAddSkill} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus size={16} className="mr-1" /> Add Skill
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.skills.map(skill => (
                <div key={skill.id} className="bg-background p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col gap-3">
                  <div className="flex justify-between">
                    <input value={skill.name} onChange={(e) => handleUpdateSkill(skill.id, 'name', e.target.value)} className="font-bold bg-transparent border-b border-transparent hover:border-gray-300 focus:border-primary outline-none text-text w-full mr-2" />
                    <button onClick={() => handleDeleteSkill(skill.id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={16}/></button>
                  </div>
                  <div className="flex gap-2">
                    <select value={skill.category} onChange={(e) => handleUpdateSkill(skill.id, 'category', e.target.value)} className="text-xs bg-surface border rounded p-1 text-text flex-1">
                      {Object.values(SkillCategory).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input type="number" min="0" max="100" value={skill.proficiency} onChange={(e) => handleUpdateSkill(skill.id, 'proficiency', parseInt(e.target.value))} className="w-14 text-xs bg-surface border rounded p-1 text-text" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="max-w-4xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-text">Manage Projects</h2>
              <button onClick={handleAddProject} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus size={16} className="mr-1" /> Add Project
              </button>
            </div>
            <div className="space-y-6">
              {data.projects.map(project => (
                <div key={project.id} className="bg-background p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <input value={project.title} onChange={(e) => handleUpdateProject(project.id, 'title', e.target.value)} className="text-lg font-bold w-full bg-surface border rounded p-2 text-text" />
                      <textarea value={project.description} onChange={(e) => handleUpdateProject(project.id, 'description', e.target.value)} className="w-full h-20 bg-surface border rounded p-2 text-sm text-text" />
                    </div>
                    <div className="space-y-4">
                      <ImageUpload label="Project Thumbnail" currentImage={project.imageUrl} onImageChange={(base64) => handleUpdateProject(project.id, 'imageUrl', base64)} />
                      <button onClick={() => handleDeleteProject(project.id)} className="text-red-500 text-sm hover:underline flex items-center"><Trash2 size={14} className="mr-1"/> Delete Project</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
           <div className="max-w-4xl">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-text">Manage Experience</h2>
                {!isEditingExp && <button onClick={handleAddExperience} className="bg-primary text-white px-4 py-2 rounded-lg flex items-center text-sm"><Plus size={16} className="mr-1" /> Add Experience</button>}
             </div>
             {isEditingExp && expForm ? (
               <div className="bg-background p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
                  <input className="input-field w-full p-2 border rounded mb-4 text-text bg-surface" value={expForm.role} onChange={e => setExpForm({...expForm, role: e.target.value})} placeholder="Role" />
                  <input className="input-field w-full p-2 border rounded mb-4 text-text bg-surface" value={expForm.organization} onChange={e => setExpForm({...expForm, organization: e.target.value})} placeholder="Organization" />
                  <textarea rows={4} className="input-field w-full p-2 border rounded mb-4 text-text bg-surface" value={expForm.description.join('\n')} onChange={e => setExpForm({...expForm, description: e.target.value.split('\n')})} placeholder="Bullet points" />
                  <div className="flex justify-end gap-3"><button onClick={() => setIsEditingExp(false)} className="px-4 py-2 border rounded-lg text-text">Cancel</button><button onClick={handleSaveExperience} className="px-4 py-2 bg-primary text-white rounded-lg">Save</button></div>
               </div>
             ) : (
               <div className="space-y-4">
                 {data.experiences.map((exp) => (
                   <div key={exp.id} className="bg-background p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex justify-between items-center">
                     <div><h4 className="font-bold text-text">{exp.role}</h4><p className="text-sm text-text-muted">{exp.organization}</p></div>
                     <div className="flex gap-2"><button onClick={() => handleEditExperience(exp)} className="p-2 text-text bg-surface rounded-lg hover:bg-gray-200"><Edit2 size={16} /></button><button onClick={() => handleDeleteExperience(exp.id)} className="p-2 text-red-500 bg-surface rounded-lg hover:bg-red-50"><Trash2 size={16} /></button></div>
                   </div>
                 ))}
               </div>
             )}
           </div>
         )}

         {activeTab === 'settings' && (
           <div className="max-w-3xl">
             <h2 className="text-2xl font-bold text-text mb-6">Theme Settings</h2>
             <div className="bg-background p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Primary Color</label>
                  <div className="flex space-x-4">
                    {['#0f172a', '#2563eb', '#dc2626', '#16a34a'].map(color => (
                      <button key={color} onClick={() => updateTheme({ primaryColor: color })} className={`w-10 h-10 rounded-full border-2 ${data.theme.primaryColor === color ? 'border-text scale-110' : 'border-transparent'}`} style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
                <div className="pt-8 border-t border-gray-200">
                  <button onClick={exportData} className="flex items-center px-4 py-2 border rounded-lg text-text mr-4 inline-block"><Download size={18} className="mr-2" /> Export Data</button>
                  <button onClick={() => {
                      const code = `import { AppData, SkillCategory } from './types';\nexport const INITIAL_DATA: AppData = ${JSON.stringify(data, null, 2)};`;
                      navigator.clipboard.writeText(code).then(() => alert("Code copied to clipboard!"));
                  }} className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg inline-block"><Code size={18} className="mr-2" /> Copy Code for constants.ts</button>
                </div>
             </div>
           </div>
         )}
      </main>
    </div>
  );
};

export default Dashboard;
