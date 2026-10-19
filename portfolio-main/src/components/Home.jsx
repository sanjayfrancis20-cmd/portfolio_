import React, { useState, useEffect } from 'react';
import { API_URL } from '../config';

const DEFAULT_BIO = {
  name: 'Sanjay Francis',
  role: 'FULL STACK DEVELOPER',
  description: 'A skilled React developer with a strong portfolio, passionate about modern frontend tech. Collaborative and committed to quality—eager to contribute creativity and bring innovative ideas to life.',
  profileImageUrl: 'https://i.im.ge/2025/05/03/vtA0hz.1000060675.jpeg',
  resumePdfUrl: '/resume.pdf'
};

export default function Home(){
  const [bio, setBio] = useState(DEFAULT_BIO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/home`)
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((data) => {
        if (data && data.name) {
          setBio(data);
        }
      })
      .catch((err) => console.log('Home content fetch fallback:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="home" className="section">
        <div className="bg-container d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" style={{ width: 40, height: 40, border: '4px solid #232a38', borderTopColor: '#7cf03d', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
          <p className="para" style={{ marginTop: 15 }}>Loading profile...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="section">
      <div className="bg-container d-flex flex-column justify-content-center">
        <div className="home-img d-flex flex-row justify-content-center">
          <div className="img-box">
            <img src={bio.profileImageUrl} className="image" alt={`${bio.name} profile`} />
          </div>
        </div>

        <div className="text-center">
          <h1 className="paragraph">{bio.name}</h1>
          <h2 className="para">I'm a <span className="heading">{bio.role}</span></h2>
          <p className="para">{bio.description}</p>
          <div className="btn-sci">
            <a href={bio.resumePdfUrl || '/resume.pdf'} className="btn" download="resume.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
