'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createRichDoc, updateRichDoc, deleteRichDoc } from '../../../store/cmsSlice';
import { parse } from 'marked';
import katex from 'katex';
import { Plus, Edit2, Trash2, X, Save, Eye, EyeOff, FileText, CheckCircle, AlertCircle } from 'lucide-react';

// Custom Markdown + LaTeX parser
function compileContent(content) {
  if (!content) return '';

  // 1. Extract block equations $$equation$$
  const blockMatches = [];
  let tempContent = content.replace(/\$\$([\s\S]+?)\$\$/g, (match, eq) => {
    try {
      const rendered = katex.renderToString(eq.trim(), { displayMode: true, throwOnError: false });
      blockMatches.push(rendered);
      return `MATHBLOCK_${blockMatches.length - 1}_MATH`;
    } catch (err) {
      return match;
    }
  });

  // 2. Extract inline equations $equation$
  const inlineMatches = [];
  tempContent = tempContent.replace(/\$([^\$\n]+?)\$/g, (match, eq) => {
    try {
      const rendered = katex.renderToString(eq.trim(), { displayMode: false, throwOnError: false });
      inlineMatches.push(rendered);
      return `MATHINLINE_${inlineMatches.length - 1}_MATH`;
    } catch (err) {
      return match;
    }
  });

  // 3. Parse Markdown using marked
  let html = '';
  try {
    html = parse(tempContent);
  } catch (err) {
    html = tempContent;
  }

  // 4. Restore block equations
  blockMatches.forEach((rendered, index) => {
    html = html.replace(`MATHBLOCK_${index}_MATH`, rendered);
  });

  // 5. Restore inline equations
  inlineMatches.forEach((rendered, index) => {
    html = html.replace(`MATHINLINE_${index}_MATH`, rendered);
  });

  return html;
}

export default function RichContentPage() {
  const dispatch = useDispatch();
  const { richDocuments } = useSelector((state) => state.cms);

  const [activeDoc, setActiveDoc] = useState(null); // null means none selected
  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  // Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ text: '', type: '' });

  const showFeedback = (text, type) => {
    setFeedback({ text, type });
    setTimeout(() => setFeedback({ text: '', type: '' }), 4000);
  };

  const handleSelectDoc = (doc) => {
    // Fetch details (already loaded in store)
    setActiveDoc(doc);
    setTitle(doc.title || '');
    setDescription(doc.description || '');
    setContent(doc.content || '');
    setIsEditing(false);
  };

  const handleCreateNew = () => {
    setActiveDoc({ id: 'new' });
    setTitle('');
    setDescription('');
    setContent(`# New Document Title

Use Markdown and LaTeX equations to write structured documentation.

## Math Examples

Inline formula: $E = mc^2$ or $\\theta_1 + \\theta_2 = 90^\\circ$

Block formula:
$$\\int_{a}^{b} f(x) dx = F(b) - F(a)$$

## Structured Lists
1. First task
   * Sub-task A
   * Sub-task B
2. Second task

## Data Matrix

| Parameter | Type | Default |
| :--- | :--- | :--- |
| **status** | String | 'running' |
| **port** | Int | 5000 |`);
    setIsEditing(true);
  };

  const handleEditActive = () => {
    setIsEditing(true);
  };

  const handleDelete = async (doc) => {
    if (confirm(`Are you sure you want to delete "${doc.title}"?`)) {
      await dispatch(deleteRichDoc(doc.id));
      setActiveDoc(null);
      showFeedback('Document deleted successfully.', 'success');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      showFeedback('Title and Content fields are required.', 'error');
      return;
    }
    setSaving(true);
    const payload = { title, description, content };

    try {
      let action;
      if (activeDoc.id === 'new') {
        action = await dispatch(createRichDoc(payload));
      } else {
        action = await dispatch(updateRichDoc({ id: activeDoc.id, docData: payload }));
      }

      if (createRichDoc.fulfilled.match(action) || updateRichDoc.fulfilled.match(action)) {
        const savedDoc = action.payload;
        setActiveDoc(savedDoc);
        setIsEditing(false);
        showFeedback('Document saved successfully.', 'success');
      } else {
        showFeedback(action.payload || 'Failed to save document.', 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4 shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Rich Content <span className="text-primary">Docs</span></h1>
          <p className="text-muted mt-2 text-sm">Write markdown documentation, study notes, or math modeling blocks.</p>
        </div>
        {!isEditing && (
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-background font-bold rounded-lg text-sm border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-150 shadow-[0_4px_10px_rgba(124,240,61,0.25)] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Doc</span>
          </button>
        )}
      </div>

      {/* Alert toast */}
      {feedback.text && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border text-sm transition-all duration-300 ${
          feedback.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200' : 'bg-red-950/90 border-red-500/30 text-red-200'
        }`}>
          {feedback.type === 'success' ? <CheckCircle className="h-5 w-5 text-emerald-400" /> : <AlertCircle className="h-5 w-5 text-red-400" />}
          <p className="font-semibold">{feedback.text}</p>
        </div>
      )}

      {/* Main Grid Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch flex-1 min-h-[500px]">
        {/* Left Side: Document list */}
        <div className="glass-panel p-4 border border-border lg:col-span-1 space-y-4 overflow-y-auto max-h-[650px]">
          <h2 className="text-xs font-bold text-muted uppercase tracking-wider">Saved Documents ({richDocuments.length})</h2>
          <div className="space-y-2">
            {richDocuments.map((doc) => {
              const active = activeDoc && activeDoc.id === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => !isEditing && handleSelectDoc(doc)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  } ${
                    active 
                      ? 'bg-primary/10 border-primary text-primary font-bold' 
                      : 'bg-background/40 border-border/80 text-muted hover:border-border hover:text-white'
                  }`}
                >
                  <h3 className="text-sm font-bold truncate">{doc.title}</h3>
                  <p className="text-[10px] text-muted truncate mt-1">{doc.description || 'No description'}</p>
                </div>
              );
            })}
            {richDocuments.length === 0 && (
              <div className="text-center py-10 text-muted text-xs">No documents available. Click "Create New Doc" to write one.</div>
            )}
          </div>
        </div>

        {/* Right Side: Active Workspace */}
        <div className="lg:col-span-3 flex flex-col">
          {activeDoc ? (
            <div className="glass-panel border border-border flex flex-col h-full overflow-hidden">
              {/* Action Toolbar */}
              <div className="px-5 py-3 border-b border-border bg-background/25 flex items-center justify-between shrink-0">
                <span className="text-xs font-bold text-muted uppercase tracking-wider">
                  {activeDoc.id === 'new' ? 'Drafting New Document' : 'Document Details'}
                </span>

                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => setShowPreview(!showPreview)}
                        className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-bold hover:bg-border/40 text-muted hover:text-white transition-colors cursor-pointer"
                      >
                        {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          if (activeDoc.id === 'new') setActiveDoc(null);
                        }}
                        className="px-3.5 py-1.5 border border-border hover:bg-border text-xs font-bold rounded-lg text-muted hover:text-white transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-1.5 px-4.5 py-1.5 bg-primary text-background font-bold rounded-lg text-xs border border-primary hover:bg-transparent hover:text-primary transition-all cursor-pointer"
                        disabled={saving}
                      >
                        {saving ? (
                          <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
                        ) : (
                          <>
                            <Save className="h-3.5 w-3.5" />
                            <span>Save Doc</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleEditActive}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-background font-bold rounded-lg text-xs border border-primary hover:bg-transparent hover:text-primary transition-all cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                        <span>Edit Document</span>
                      </button>
                      <button
                        onClick={() => handleDelete(activeDoc)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 border border-red-500/30 hover:bg-red-500/10 text-red-400 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Document Work Area */}
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[480px]">
                {/* Editor Column */}
                {isEditing ? (
                  <div className="flex-1 p-5 space-y-4 overflow-y-auto border-r border-border/80">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-muted uppercase">Document Title</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2.5 glass-input text-sm"
                        placeholder="Enter title"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-muted uppercase">Brief Description Summary</label>
                      <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2.5 glass-input text-sm"
                        placeholder="Summary description"
                      />
                    </div>

                    <div className="space-y-1.5 flex-1 flex flex-col">
                      <label className="text-xs font-bold text-muted uppercase">Markdown & LaTeX content</label>
                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full flex-1 min-h-[300px] px-4 py-2.5 glass-input text-sm font-mono resize-none leading-relaxed"
                        placeholder="Write using Markdown and Math equations..."
                        required
                      ></textarea>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 p-6 overflow-y-auto space-y-4 border-r border-border/80">
                    <h1 className="text-2xl font-extrabold text-white">{activeDoc.title}</h1>
                    <p className="text-xs text-primary font-semibold">{activeDoc.description}</p>
                    <p className="text-[10px] text-muted">Created on {new Date(activeDoc.createdAt || Date.now()).toLocaleDateString()}</p>
                    <div className="border-t border-border/60 my-4"></div>
                    {/* Render static doc compile */}
                    <div 
                      className="markdown-body text-sm leading-relaxed" 
                      dangerouslySetInnerHTML={{ __html: compileContent(activeDoc.content) }} 
                    />
                  </div>
                )}

                {/* Preview Column */}
                {isEditing && showPreview && (
                  <div className="flex-1 p-5 bg-background/30 overflow-y-auto">
                    <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 pb-2 border-b border-border/50">Live Parser Output</h3>
                    <div className="space-y-2">
                      <h1 className="text-2xl font-extrabold text-white">{title || 'No Title'}</h1>
                      <p className="text-xs text-primary font-semibold">{description || 'No description'}</p>
                      <div className="border-t border-border/40 my-3"></div>
                      <div 
                        className="markdown-body text-sm leading-relaxed" 
                        dangerouslySetInnerHTML={{ __html: compileContent(content) }} 
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="glass-panel flex-1 border border-border flex flex-col items-center justify-center p-12 text-center text-muted gap-3">
              <FileText className="h-12 w-12 text-border" />
              <h2 className="text-base font-extrabold text-white">No Document Selected</h2>
              <p className="text-xs max-w-sm">Select an existing document from the left list to review/edit, or click "Create New Doc" to draft a new piece.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
