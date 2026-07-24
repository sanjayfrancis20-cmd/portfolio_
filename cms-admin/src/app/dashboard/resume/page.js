'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  addEducation, updateEducation, deleteEducation, 
  addSkill, updateSkill, deleteSkill, 
  upsertAboutItem, deleteAboutItem 
} from '../../../store/cmsSlice';
import { Plus, Edit2, Trash2, X, Save, FileText, Sparkles, UserCheck } from 'lucide-react';

export default function ResumeConfigPage() {
  const dispatch = useDispatch();
  const { education, skills, aboutMe } = useSelector((state) => state.cms);
  const [activeTab, setActiveTab] = useState('Education');

  // Modal Control
  const [eduModalOpen, setEduModalOpen] = useState(false);
  const [eduEditingId, setEduEditingId] = useState(null);
  
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [skillEditingId, setSkillEditingId] = useState(null);

  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  // Form Fields - Education
  const [year, setYear] = useState('');
  const [head, setHead] = useState('');
  const [company, setCompany] = useState('');
  const [eduDesc, setEduDesc] = useState('');

  // Form Fields - Skills
  const [skillName, setSkillName] = useState('');
  const [skillLogo, setSkillLogo] = useState('');
  const [skillLink, setSkillLink] = useState('');

  // Form Fields - About Me
  const [aboutKey, setAboutKey] = useState('');
  const [aboutVal, setAboutVal] = useState('');

  const [saving, setSaving] = useState(false);

  // Modal Handlers - Education
  const openAddEduModal = () => {
    setEduEditingId(null);
    setYear('');
    setHead('');
    setCompany('');
    setEduDesc('');
    setEduModalOpen(true);
  };

  const openEditEduModal = (e) => {
    setEduEditingId(e.id);
    setYear(e.year || '');
    setHead(e.head || '');
    setCompany(e.company || '');
    setEduDesc(e.description || '');
    setEduModalOpen(true);
  };

  const handleEduSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { year, head, company, description: eduDesc };
    try {
      if (eduEditingId === null) {
        await dispatch(addEducation(payload));
      } else {
        await dispatch(updateEducation({ id: eduEditingId, eduData: payload }));
      }
      setEduModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleEduDelete = async (id) => {
    if (confirm('Delete this education timeline milestone?')) {
      await dispatch(deleteEducation(id));
    }
  };

  // Modal Handlers - Skills
  const openAddSkillModal = () => {
    setSkillEditingId(null);
    setSkillName('');
    setSkillLogo('');
    setSkillLink('');
    setSkillModalOpen(true);
  };

  const openEditSkillModal = (s) => {
    setSkillEditingId(s.id);
    setSkillName(s.name || '');
    setSkillLogo(s.logo || '');
    setSkillLink(s.link || '');
    setSkillModalOpen(true);
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { name: skillName, logo: skillLogo, link: skillLink || null };
    try {
      if (skillEditingId === null) {
        await dispatch(addSkill(payload));
      } else {
        await dispatch(updateSkill({ id: skillEditingId, skillData: payload }));
      }
      setSkillModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleSkillDelete = async (id) => {
    if (confirm('Are you sure you want to delete this skill?')) {
      await dispatch(deleteSkill(id));
    }
  };

  // About Me Handlers
  const handleAboutSubmit = async (e) => {
    e.preventDefault();
    if (!aboutKey.trim()) return;
    setSaving(true);
    try {
      await dispatch(upsertAboutItem({ key: aboutKey.trim(), value: aboutVal }));
      setAboutModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const openAboutEdit = (item) => {
    setAboutKey(item.key);
    setAboutVal(item.value);
    setAboutModalOpen(true);
  };

  const handleAboutDelete = async (key) => {
    if (confirm(`Remove custom metadata key: "${key}"?`)) {
      await dispatch(deleteAboutItem(key));
    }
  };

  const tabs = [
    { name: 'Education', icon: FileText },
    { name: 'Skills', icon: Sparkles },
    { name: 'Aboutme', icon: UserCheck }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Resume <span className="text-primary">Configurator</span></h1>
        <p className="text-muted mt-2 text-sm">Manage Education milestones, technical Skills stack, and About Me parameters.</p>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-border gap-2">
        {tabs.map(t => {
          const Icon = t.icon;
          const active = activeTab === t.name;
          return (
            <button
              key={t.name}
              onClick={() => setActiveTab(t.name)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 font-bold text-sm transition-all duration-150 cursor-pointer ${
                active 
                  ? 'border-primary text-primary bg-primary/5' 
                  : 'border-transparent text-muted hover:text-white hover:bg-border/20'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.name === 'Aboutme' ? 'About Me' : t.name}</span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1: EDUCATION ================= */}
      {activeTab === 'Education' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Education Timeline</h2>
            <button
              onClick={openAddEduModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-background font-bold rounded-lg text-xs border border-primary hover:bg-transparent hover:text-primary transition-all duration-150 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Education</span>
            </button>
          </div>

          <div className="space-y-4">
            {education.map(edu => (
              <div key={edu.id} className="glass-panel p-5 border border-border flex items-start justify-between gap-6 hover:border-primary/20 transition-colors">
                <div className="space-y-2">
                  <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/25 text-primary text-[10px] font-extrabold">
                    {edu.year}
                  </span>
                  <h3 className="text-base font-extrabold text-white">{edu.head}</h3>
                  <p className="text-xs text-primary font-bold">{edu.company}</p>
                  <p className="text-xs text-muted leading-relaxed">{edu.description}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button 
                    onClick={() => openEditEduModal(edu)} 
                    className="p-1.5 rounded hover:bg-primary/10 border border-border text-primary hover:border-primary/20 transition-all cursor-pointer"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    onClick={() => handleEduDelete(edu.id)} 
                    className="p-1.5 rounded hover:bg-red-500/10 border border-border text-red-450 hover:border-red-500/20 transition-all cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 2: SKILLS ================= */}
      {activeTab === 'Skills' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Skills Matrix</h2>
            <button
              onClick={openAddSkillModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-background font-bold rounded-lg text-xs border border-primary hover:bg-transparent hover:text-primary transition-all duration-150 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Skill</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map(s => (
              <div key={s.id} className="glass-panel p-4 border border-border flex flex-col items-center text-center justify-between gap-3 hover:border-primary/20 transition-colors">
                <div className="flex flex-col items-center gap-2">
                  <img src={s.logo} alt={s.name} className="h-10 w-10 object-contain" />
                  <span className="text-xs font-bold text-white">{s.name}</span>
                  {s.link && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 uppercase font-extrabold">
                      Cert
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 mt-1 border-t border-border/60 pt-2 w-full justify-center">
                  <button 
                    onClick={() => openEditSkillModal(s)} 
                    className="p-1 rounded text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                  >
                    <Edit2 className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => handleSkillDelete(s.id)} 
                    className="p-1 rounded text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: ABOUT ME ================= */}
      {activeTab === 'Aboutme' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">About Me Key-Values</h2>
            <button
              onClick={() => {
                setAboutKey('');
                setAboutVal('');
                setAboutModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-background font-bold rounded-lg text-xs border border-primary hover:bg-transparent hover:text-primary transition-all duration-150 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Info Row</span>
            </button>
          </div>

          <div className="glass-panel overflow-hidden border border-border">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-background/80 text-primary border-b border-border text-left">
                  <th className="p-3.5 font-bold uppercase tracking-wider text-xs">Metadata Key</th>
                  <th className="p-3.5 font-bold uppercase tracking-wider text-xs">Value</th>
                  <th className="p-3.5 text-right font-bold uppercase tracking-wider text-xs">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {aboutMe.map(item => (
                  <tr key={item.key} className="hover:bg-border/20 transition-colors">
                    <td className="p-3.5 font-extrabold text-white text-xs">{item.key}</td>
                    <td className="p-3.5 text-muted text-xs">{item.value}</td>
                    <td className="p-3.5 text-right flex justify-end gap-2">
                      <button 
                        onClick={() => openAboutEdit(item)}
                        className="p-1.5 rounded hover:bg-primary/10 text-primary transition-colors cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button 
                        onClick={() => handleAboutDelete(item.key)}
                        className="p-1.5 rounded hover:bg-red-500/10 text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= MODAL: EDUCATION ================= */}
      {eduModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-md p-6 border border-border space-y-6 animate-zoom-in">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">{eduEditingId === null ? 'Add Timeline Item' : 'Edit Timeline Item'}</h2>
              <button onClick={() => setEduModalOpen(false)} className="p-1 text-muted hover:text-white"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleEduSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Year</label>
                <input type="text" value={year} onChange={(e) => setYear(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. 2025" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Degree/Role Title</label>
                <input type="text" value={head} onChange={(e) => setHead(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. Master of Chemistry" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Company/Institution</label>
                <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. St. Joseph's College" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Location/Description</label>
                <input type="text" value={eduDesc} onChange={(e) => setEduDesc(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. Tiruchirappalli" />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setEduModalOpen(false)} className="px-4 py-2 border border-border hover:bg-border text-sm font-semibold rounded-lg text-muted cursor-pointer">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-4.5 py-2 bg-primary text-background font-bold rounded-lg text-sm cursor-pointer" disabled={saving}>
                  <Save className="h-4 w-4" />
                  <span>{eduEditingId === null ? 'Add' : 'Save'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: SKILLS ================= */}
      {skillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-md p-6 border border-border space-y-6 animate-zoom-in">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">{skillEditingId === null ? 'Add Skill Item' : 'Edit Skill Item'}</h2>
              <button onClick={() => setSkillModalOpen(false)} className="p-1 text-muted hover:text-white"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSkillSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Skill Name</label>
                <input type="text" value={skillName} onChange={(e) => setSkillName(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Logo SVG/Image Link</label>
                <input type="text" value={skillLogo} onChange={(e) => setSkillLogo(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="https://cdn.jsdelivr.net/..." required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Certificate Link (Optional)</label>
                <input type="text" value={skillLink} onChange={(e) => setSkillLink(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="https://certificates..." />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setSkillModalOpen(false)} className="px-4 py-2 border border-border hover:bg-border text-sm font-semibold rounded-lg text-muted cursor-pointer">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-4.5 py-2 bg-primary text-background font-bold rounded-lg text-sm cursor-pointer" disabled={saving}>
                  <Save className="h-4 w-4" />
                  <span>{skillEditingId === null ? 'Add' : 'Save'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ABOUT ME ================= */}
      {aboutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-md p-6 border border-border space-y-6 animate-zoom-in">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">Edit About Info</h2>
              <button onClick={() => setAboutModalOpen(false)} className="p-1 text-muted hover:text-white"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleAboutSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Key Name</label>
                <input type="text" value={aboutKey} onChange={(e) => setAboutKey(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. Nationality" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted uppercase">Value</label>
                <input type="text" value={aboutVal} onChange={(e) => setAboutVal(e.target.value)} className="w-full px-3 py-2 glass-input text-sm" placeholder="e.g. Indian" required />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                <button type="button" onClick={() => setAboutModalOpen(false)} className="px-4 py-2 border border-border hover:bg-border text-sm font-semibold rounded-lg text-muted cursor-pointer">Cancel</button>
                <button type="submit" className="flex items-center gap-1.5 px-4.5 py-2 bg-primary text-background font-bold rounded-lg text-sm cursor-pointer" disabled={saving}>
                  <Save className="h-4 w-4" />
                  <span>Save Info</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
