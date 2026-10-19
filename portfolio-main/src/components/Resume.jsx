import React, { useState, useEffect } from 'react';
import { API_URL } from '../config';

const TABS = ['Experience', 'Education', 'Skills', 'Aboutme'];

const DEFAULT_EXPERIENCE = [
  {
    id: 1,
    year: '01/2025 – Present',
    head: 'Freelance Full Stack Developer',
    company: 'Remote',
    description: 'Developed and deployed full-stack web applications using React.js, Node.js, Express.js, and MySQL. Built REST APIs, JWT authentication, and optimized web performance.'
  }
];

const DEFAULT_EDUCATION = [
  {
    id: 1,
    year: '2021',
    head: 'M.Sc. Chemistry',
    company: "St. Joseph's Arts & Science College, Trichy",
    description: 'CGPA: 7.4'
  },
  {
    id: 2,
    year: '2018',
    head: 'B.Sc. Chemistry',
    company: "St. Joseph's Arts & Science College, Trichy",
    description: 'CGPA: 6.4'
  }
];

const DEFAULT_SKILLS = [
  { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', link: 'https://certificates.ccbp.in/intensive/static-website?id=OXKMJMPBRH' },
  { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg', link: 'https://certificates.ccbp.in/intensive/responsive-website?id=GSVRCGGZYO' },
  { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', link: 'https://certificates.ccbp.in/intensive/dynamic-web-application?id=RMWDVTZHUN' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', link: 'https://certificates.ccbp.in/intensive/introduction-to-databases?id=ZUTYSXFZNO' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', link: 'https://certificates.ccbp.in/intensive/node-js?id=FTWMYNXTAF' },
  { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', link: 'https://certificates.ccbp.in/intensive/react-js?id=SQZWOZTHEL' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', link: 'https://certificates.ccbp.in/intensive/programming-foundations?id=XWCPTTFFTI' },
  { name: 'ES6', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', link: 'https://certificates.ccbp.in/intensive/javascript-essentials?id=ZAODECMJDK' }
];

const DEFAULT_ABOUT = [
  { key: 'Name', value: 'Sanjay Francis A' },
  { key: 'Role', value: 'Full Stack Web Developer' },
  { key: 'Experience', value: '1+ Year' },
  { key: 'Location', value: 'Tamil Nadu, India' },
  { key: 'Phone', value: '(+91) 63804 27622' },
  { key: 'Email', value: 'sanjayfrancis20@gmail.com' },
  { key: 'GitHub', value: 'github.com/sanjayfrancis20-cmd' },
  { key: 'LinkedIn', value: 'linkedin.com/in/sanjay-francis-0374141aa' },
  { key: 'Languages', value: 'Tamil, English' }
];

export default function Resume() {
  const [active, setActive] = useState('Experience');
  const [experience, setExperience] = useState(DEFAULT_EXPERIENCE);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [aboutMe, setAboutMe] = useState(DEFAULT_ABOUT);

  useEffect(() => {
    fetch(`${API_URL}/resume`)
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((data) => {
        if (data) {
          if (Array.isArray(data.experience) && data.experience.length > 0) {
            setExperience(data.experience);
          }
          if (Array.isArray(data.education) && data.education.length > 0) {
            setEducation(data.education);
          }
          if (Array.isArray(data.skills) && data.skills.length > 0) {
            setSkills(data.skills);
          }
          if (Array.isArray(data.aboutMe) && data.aboutMe.length > 0) {
            setAboutMe(data.aboutMe);
          }
        }
      })
      .catch((err) => console.log('Resume content fetch fallback:', err));
  }, []);

  return (
    <section id="resume" className="section">
      <div className="bg-container">
        <div className="resume-container">
          <div className="resume-box">
            <h2 className="heading">Why Hire Me?</h2>
            <p className="para">I align skills, experience, and passion with your product and culture—shipping clean code and collaborating tightly with teams.</p>
            <div className="resume-tabs-container">
              {TABS.map(tab => (
                <button key={tab} className={`resume-btn ${active === tab ? 'active' : ''}`} onClick={() => setActive(tab)} data-target={tab}>{tab}</button>
              ))}
            </div>

            <div style={{ marginTop: '20px' }}>
              <a
                href="/resume.pdf"
                className="btn"
                download="resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: '100%',
                  boxSizing: 'border-box',
                  textAlign: 'center',
                  padding: '12px 20px'
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
            </div>
          </div>

          <div className="resume-box">
            <div className={`resume-detail Experience ${active === 'Experience' ? 'active' : ''}`} id="Experience">
              <h2 className="heading">My <span>Experience</span></h2>
              <p className="para">1+ year of hands-on experience building responsive, scalable web applications.</p>
              <div className="resume-list">
                {experience.map((exp) => (
                  <div className="resume-item" key={exp.id}>
                    <p className="year">{exp.year}</p>
                    <h3 className="head">{exp.head}</h3>
                    <p className="company para">{exp.company}</p>
                    <p className="para">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`resume-detail Education ${active === 'Education' ? 'active' : ''}`} id="Education">
              <h2 className="heading">My <span>Education</span></h2>
              <p className="para">Continuous learning through formal programs and hands-on building.</p>
              <div className="resume-list">
                {education.map((edu) => (
                  <div className="resume-item" key={edu.id}>
                    <p className="year">{edu.year}</p>
                    <h3 className="head">{edu.head}</h3>
                    <p className="company para">{edu.company}</p>
                    <p className="para">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`resume-detail Skills ${active === 'Skills' ? 'active' : ''}`} id="Skills">
              <h2 className="heading">My <span>Skills</span></h2>
              <p className="para">Core tools I use to build performant, maintainable products.</p>
              <div className="resume-list">
                {skills.map((s, idx) => {
                  if (s.link) {
                    return (
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-item skill-card linkable-skill"
                        key={s.id || idx}
                        style={{ textDecoration: 'none' }}
                      >
                        <span className="certificate-badge">Cert</span>
                        <img src={s.logo} alt={s.name} className="skill-logo" />
                        <span>{s.name}</span>
                      </a>
                    );
                  }
                  return (
                    <div className="resume-item skill-card" key={s.id || idx}>
                      <img src={s.logo} alt={s.name} className="skill-logo" />
                      <span>{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`resume-detail Aboutme ${active === 'Aboutme' ? 'active' : ''}`} id="Aboutme">
              <h2 className="heading">My <span>About me</span></h2>
              <p className="para">I love product thinking, clean UI, and making DX delightful.</p>
              <div className="resume-list">
                {aboutMe.map((item, idx) => (
                  <div className="resume-item" key={item.key || idx}>
                    <p className="para">{item.key} : <span>{item.value}</span></p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

