import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header(){
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header>
      <div className="container">
        <NavLink to="/" className="logo" onClick={closeMenu}>Sanjay Francis.A</NavLink>
        <button 
          className={`menu-toggle ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu} 
          aria-label="Toggle Navigation Menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <nav id="main-nav" className={isOpen ? 'nav-open' : ''}>
          <NavLink exact to="/" className="nav-link" activeClassName="active" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/resume" className="nav-link" activeClassName="active" onClick={closeMenu}>Resume</NavLink>
          <NavLink to="/projects" className="nav-link" activeClassName="active" onClick={closeMenu}>Projects</NavLink>
          <NavLink to="/docs" className="nav-link" activeClassName="active" onClick={closeMenu}>Docs</NavLink>
          <NavLink to="/contact" className="nav-link" activeClassName="active" onClick={closeMenu}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}
