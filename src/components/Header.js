import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header(){
  const loc = useLocation();
  const toggleTheme = ()=>{
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  return (
    <header className="py-3 bg-white border-bottom">
      <div className="container d-flex align-items-center">
        <div className="header-brand">Smart Task Manager</div>
        <nav className="ms-auto">
          <Link className={`me-3 ${loc.pathname==='/' ? 'text-primary' : ''}`} to="/">Home</Link>
          <Link className={`me-3 ${loc.pathname==='/about' ? 'text-primary' : ''}`} to="/about">About</Link>
          <button className="btn btn-sm btn-outline-secondary" onClick={toggleTheme}>Toggle Theme</button>
        </nav>
      </div>
    </header>
  );
}