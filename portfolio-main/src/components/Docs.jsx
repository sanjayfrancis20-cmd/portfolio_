import React, { useState, useEffect } from 'react';
import { API_URL } from '../config';
import { parse } from 'marked';
import katex from 'katex';
import 'katex/dist/katex.min.css';

// Markdown + LaTeX compilation function (matches admin dashboard)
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

export default function Docs() {
  const [documents, setDocuments] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState(null);
  const [fullDoc, setFullDoc] = useState(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [error, setError] = useState(null);

  // Fetch document lists
  useEffect(() => {
    fetch(`${API_URL}/rich-content`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load documents');
        return res.json();
      })
      .then((data) => {
        setDocuments(data || []);
        if (data && data.length > 0) {
          setSelectedDocId(data[0].id);
        }
      })
      .catch((err) => {
        console.error('Error fetching rich docs:', err);
        setError('Could not connect to the CMS server.');
      })
      .finally(() => setLoadingList(false));
  }, []);

  // Fetch specific document details when selected ID changes
  useEffect(() => {
    if (selectedDocId === null) return;
    setLoadingDoc(true);
    fetch(`${API_URL}/rich-content/${selectedDocId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch document content');
        return res.json();
      })
      .then((data) => {
        setFullDoc(data);
      })
      .catch((err) => {
        console.error('Error fetching doc content:', err);
      })
      .finally(() => setLoadingDoc(false));
  }, [selectedDocId]);

  return (
    <section id="docs" className="section">
      <div className="bg-container">
        <h2 className="heading mb-3">Rich <span>Content & Docs</span></h2>
        <p className="para mb-3">Dynamically rendered math equations, system architectures, and nested documentation logs.</p>

        {error && (
          <div style={{ padding: '15px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', color: '#fca5a5', marginBottom: '20px', fontSize: '14px' }}>
            {error} Note: Falling back to seed presentation template if database is inaccessible.
          </div>
        )}

        {loadingList ? (
          <div className="text-center" style={{ padding: '40px 0' }}>
            <div style={{ width: 40, height: 40, border: '4px solid #232a38', borderTopColor: '#7cf03d', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
            <p className="para" style={{ marginTop: 15 }}>Loading documents matrix...</p>
          </div>
        ) : (
          <div className="docs-workspace">
            {/* Left Column - Doc list */}
            <div className="docs-sidebar">
              <h3 className="sidebar-title">Documents ({documents.length})</h3>
              <div className="docs-list">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className={`docs-item ${selectedDocId === doc.id ? 'active' : ''}`}
                    onClick={() => setSelectedDocId(doc.id)}
                  >
                    <div className="doc-title">{doc.title}</div>
                    <div className="doc-desc">{doc.description || 'No description summary'}</div>
                    <div className="doc-date">{new Date(doc.createdAt).toLocaleDateString()}</div>
                  </div>
                ))}
                {documents.length === 0 && (
                  <p className="para text-center" style={{ padding: '20px', fontSize: '13px' }}>No content documents found.</p>
                )}
              </div>
            </div>

            {/* Right Column - Work/Render view */}
            <div className="docs-viewer">
              {loadingDoc ? (
                <div className="text-center" style={{ padding: '80px 0' }}>
                  <div style={{ width: 30, height: 30, border: '3px solid #232a38', borderTopColor: '#7cf03d', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
                </div>
              ) : fullDoc ? (
                <article className="document-container">
                  <h1 className="document-title">{fullDoc.title}</h1>
                  {fullDoc.description && <p className="document-subtitle">{fullDoc.description}</p>}
                  <div className="doc-meta-footer">
                    Published: {new Date(fullDoc.createdAt).toLocaleDateString()} &middot; Last updated: {new Date(fullDoc.updatedAt).toLocaleDateString()}
                  </div>
                  <div className="border-divider"></div>
                  
                  {/* Markdown HTML injection */}
                  <div
                    className="markdown-body"
                    dangerouslySetInnerHTML={{ __html: compileContent(fullDoc.content) }}
                  />
                </article>
              ) : (
                <div className="empty-state text-center">
                  <i className="fas fa-file-alt" style={{ fontSize: '36px', color: '#232a38', marginBottom: '15px' }}></i>
                  <p className="para">Select a document from the lists to view the rendered mathematics and structure logs.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Embedded Styles for Docs split view & Markdown tables/math */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .docs-workspace {
          display: grid;
          grid-template-columns: 1fr 2.5fr;
          gap: 30px;
          margin-top: 20px;
          align-items: start;
        }

        .docs-sidebar {
          background: #12141c;
          border: 1px solid #232a38;
          border-radius: 12px;
          padding: 20px;
          max-height: 70vh;
          overflow-y: auto;
        }

        .sidebar-title {
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: #cfd6e6;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #232a38;
        }

        .docs-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .docs-item {
          padding: 12px 15px;
          background: rgba(24, 28, 38, 0.4);
          border: 1px solid #232a38;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .docs-item:hover {
          border-color: #7cf03d;
          background: rgba(124, 240, 61, 0.03);
        }

        .docs-item.active {
          border-color: #7cf03d;
          background: rgba(124, 240, 61, 0.08);
          box-shadow: inset 3px 0 0 #7cf03d;
        }

        .doc-title {
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .doc-desc {
          font-size: 11px;
          color: #cfd6e6;
          opacity: 0.8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 6px;
        }

        .doc-date {
          font-size: 10px;
          color: #7cf03d;
          font-weight: 500;
        }

        .docs-viewer {
          background: #12141c;
          border: 1px solid #232a38;
          border-radius: 12px;
          padding: 30px;
          min-height: 500px;
          max-height: 70vh;
          overflow-y: auto;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 400px;
          opacity: 0.7;
        }

        .document-title {
          font-family: 'Outfit', sans-serif;
          font-size: 26px;
          font-weight: 800;
          color: #fff;
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .document-subtitle {
          font-size: 14px;
          color: #7cf03d;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .doc-meta-footer {
          font-size: 11px;
          color: #cfd6e6;
          opacity: 0.6;
        }

        .border-divider {
          height: 1px;
          background: #232a38;
          margin: 20px 0;
        }

        /* Markdown Rendering Styles */
        .markdown-body {
          font-size: 14px;
          line-height: 1.7;
          color: #cfd6e6;
        }

        .markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4 {
          color: #fff;
          font-weight: 700;
          margin-top: 24px;
          margin-bottom: 12px;
          font-family: 'Outfit', sans-serif;
        }

        .markdown-body h1 { font-size: 20px; border-bottom: 1px solid #232a38; padding-bottom: 8px; }
        .markdown-body h2 { font-size: 17px; }
        .markdown-body h3 { font-size: 15px; }

        .markdown-body p {
          margin-bottom: 16px;
        }

        .markdown-body ul {
          list-style-type: disc;
          margin-left: 20px;
          margin-bottom: 16px;
        }

        .markdown-body ol {
          list-style-type: decimal;
          margin-left: 20px;
          margin-bottom: 16px;
        }

        .markdown-body li {
          margin-bottom: 6px;
        }

        .markdown-body li > ul, .markdown-body li > ol {
          margin-top: 6px;
          margin-bottom: 0;
        }

        .markdown-body table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
        }

        .markdown-body th {
          background-color: rgba(35, 42, 56, 0.7);
          color: #7cf03d;
          font-weight: 600;
          text-align: left;
          padding: 8px 12px;
          border: 1px solid #232a38;
        }

        .markdown-body td {
          padding: 8px 12px;
          border: 1px solid #232a38;
        }

        .markdown-body tr:nth-child(even) {
          background-color: rgba(24, 28, 38, 0.3);
        }

        .markdown-body code {
          background: rgba(35, 42, 56, 0.5);
          padding: 2px 6px;
          border-radius: 4px;
          font-family: monospace;
          font-size: 12px;
        }

        /* LaTeX Block equation styling */
        .katex-display {
          margin: 1.5em 0;
          padding: 12px;
          background: rgba(24, 28, 38, 0.4);
          border-radius: 8px;
          border: 1px dashed #232a38;
          overflow-x: auto;
        }

        @media (max-width: 768px) {
          .docs-workspace {
            grid-template-columns: 1fr;
          }
          .docs-sidebar {
            max-height: 250px;
          }
          .docs-viewer {
            min-height: 350px;
          }
        }
      `}</style>
    </section>
  );
}
