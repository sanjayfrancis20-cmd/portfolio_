'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProject, updateProject, deleteProject } from '../../../store/cmsSlice';
import { Plus, Edit2, Trash2, Globe, Github, X, Save } from 'lucide-react';

export default function ProjectsConfigPage() {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.cms);

  // Modal Control
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // null means adding

  // Form Fields
  const [title, setTitle] = useState('');
  const [meta, setMeta] = useState('');
  const [tags, setTags] = useState('');
  const [category, setCategory] = useState('react');
  const [thumb, setThumb] = useState('');
  const [live, setLive] = useState('');
  const [code, setCode] = useState('');

  const [saving, setSaving] = useState(false);

  const openAddModal = () => {
    setEditingId(null);
    setTitle('');
    setMeta('');
    setTags('');
    setCategory('react');
    setThumb('');
    setLive('#');
    setCode('#');
    setModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingId(p.id);
    setTitle(p.title || '');
    setMeta(p.meta || '');
    setTags(Array.isArray(p.tags) ? p.tags.join(', ') : p.tags || '');
    setCategory(p.category || 'react');
    setThumb(p.thumb || '');
    setLive(p.live || '#');
    setCode(p.code || '#');
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this project?')) {
      await dispatch(deleteProject(id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Convert comma-separated string to tag array
    const tagArray = tags.split(',').map(t => t.trim()).filter(Boolean);
    const payload = {
      title,
      meta,
      tags: tagArray,
      category,
      thumb,
      live,
      code,
    };

    try {
      if (editingId === null) {
        await dispatch(createProject(payload));
      } else {
        await dispatch(updateProject({ id: editingId, projectData: payload }));
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Projects <span className="text-primary">Catalog</span></h1>
          <p className="text-muted mt-2 text-sm">Add, update, or remove portfolio pieces rendered on the showcase grid.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-background font-bold rounded-lg text-sm border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 shadow-[0_4px_10px_rgba(124,240,61,0.25)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="glass-panel overflow-hidden border border-border/80 flex flex-col justify-between hover-scale">
            <div>
              {/* Thumbnail */}
              <div className="h-40 bg-background/50 relative overflow-hidden flex items-center justify-center border-b border-border">
                {project.thumb ? (
                  <img 
                    src={project.thumb.startsWith('http') ? project.thumb : `http://localhost:3000${project.thumb}`} 
                    alt={project.title} 
                    className="h-full w-full object-cover" 
                  />
                ) : (
                  <div className="text-muted/40 font-bold text-xs uppercase">No Thumbnail</div>
                )}
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-primary/20 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-white leading-tight truncate">{project.title}</h3>
                <p className="text-xs text-muted leading-relaxed line-clamp-2">{project.meta}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags?.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-border/40 text-muted/90 text-[10px] font-semibold border border-border/50">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="px-5 py-4 border-t border-border bg-background/25 flex items-center justify-between">
              {/* Public site Links */}
              <div className="flex items-center gap-3">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-md hover:bg-border text-muted hover:text-white transition-colors">
                  <Globe className="h-4 w-4" />
                </a>
                <a href={project.code} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-md hover:bg-border text-muted hover:text-white transition-colors">
                  <Github className="h-4 w-4" />
                </a>
              </div>

              {/* Admin edit buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(project)}
                  className="p-1.5 rounded-md hover:bg-primary/10 border border-border text-primary hover:border-primary/20 transition-all cursor-pointer"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-1.5 rounded-md hover:bg-red-500/10 border border-border text-red-400 hover:border-red-500/20 transition-all cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Overlay Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-lg p-6 border border-border flex flex-col justify-between space-y-6">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="text-lg font-bold">
                {editingId === null ? 'Add New Project' : 'Edit Project Details'}
              </h2>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-1 rounded bg-border/40 hover:bg-border text-muted hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-muted uppercase">Project Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    required
                  />
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-muted uppercase">Meta Technologies (Subtitle)</label>
                  <input
                    type="text"
                    value={meta}
                    onChange={(e) => setMeta(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    placeholder="e.g. React, Redux, Node.js"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted uppercase">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                  >
                    <option value="react">React</option>
                    <option value="node">Node</option>
                    <option value="react fullstack">Fullstack</option>
                    <option value="ui html css">UI HTML CSS</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted uppercase">Thumbnail URL</label>
                  <input
                    type="text"
                    value={thumb}
                    onChange={(e) => setThumb(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    placeholder="e.g. /user-directory-thumb.png"
                    required
                  />
                </div>

                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-muted uppercase">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    placeholder="e.g. React, Finance, Charts"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted uppercase">Live URL</label>
                  <input
                    type="text"
                    value={live}
                    onChange={(e) => setLive(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted uppercase">Code Repository URL</label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3 py-2 glass-input text-sm"
                    required
                  />
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-border hover:bg-border text-sm font-semibold rounded-lg text-muted hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4.5 py-2 bg-primary text-background font-bold rounded-lg text-sm border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 cursor-pointer disabled:opacity-50"
                  disabled={saving}
                >
                  {saving ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>{editingId === null ? 'Add Project' : 'Save Changes'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
