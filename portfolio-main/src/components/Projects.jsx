import React, { useState, useEffect } from 'react';
import { API_URL } from '../config';

const DEFAULT_PROJECTS = [
  {
    title: 'User Directory',
    meta: 'React, Vite, Recharts, Tailwind CSS',
    tags: ['React', 'Vite', 'Dashboard'],
    category: 'react fullstack',
    thumb: '/user-directory-thumb.png',
    live: 'https://user-dusky-one.vercel.app/',
    code: 'https://github.com/sanjayfrancis20-cmd/user.git'
  },
  {
    title: 'Expense Tracker',
    meta: 'React, CSS, Responsive',
    tags: ['React', 'Finance', 'Responsive'],
    category: 'react',
    thumb: '/expense-tracker-thumb.png',
    live: 'https://money-tracker-phi-sable.vercel.app/',
    code: 'https://github.com/sanjayfrancis20-cmd/expense-tracker.git'
  },
  {
    title: 'E-commerce Storefront',
    meta: 'React, React Router, Context, Stripe',
    tags: ['React', 'Full-Stack'],
    category: 'react fullstack',
    thumb: '/ecommerce-thumb.png',
    live: 'https://ecommerce-lime-six-67.vercel.app',
    code: 'https://github.com/sanjayfrancis20-cmd/ecommerce'
  },
  {
    title: 'Party Menu',
    meta: 'HTML, CSS, JavaScript, Responsive',
    tags: ['HTML', 'CSS', 'Responsive'],
    category: 'ui html css',
    thumb: '/menu-thumb.png',
    live: 'https://menu-sand-two.vercel.app',
    code: 'https://github.com/sanjayfrancis20-cmd/menu.git'
  }
];

const FILTERS = ['all', 'react', 'node', 'fullstack', 'ui'];

export default function Projects() {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch(`${API_URL}/projects`)
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch((err) => console.log('Projects content fetch fallback:', err));
  }, []);

  return (
    <section id="portfolio" className="section">
      <div className="bg-container">
        <h2 className="heading mb-3">My <span>Projects</span></h2>
        <p className="para mb-3">Selected work across React, Node, and full-stack projects.</p>

        <div className="portfolio-controls" id="portfolio-filters">
          {FILTERS.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)} data-filter={f}>{f}</button>
          ))}
        </div>

        <div className="portfolio-grid" id="portfolio-grid">
          {projects.filter(p => filter === 'all' || p.category.split(/\s+/).includes(filter)).map(p => (
            <article key={p.title} className="project-card" data-category={p.category}>
              <img className="project-thumb" src={p.thumb} alt={p.title} />
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <div className="project-meta">{p.meta}</div>
                <div className="project-tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                <div className="project-actions">
                  {p.live !== '#' && (
                    <a className="link-btn" href={p.live} target="_blank" rel="noopener noreferrer">Live</a>
                  )}
                  {p.code !== '#' && (
                    <a className="link-btn" href={p.code} target="_blank" rel="noopener noreferrer">Code</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
