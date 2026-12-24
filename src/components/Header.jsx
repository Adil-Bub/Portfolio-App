import React from 'react';
import {Download, Moon, Sun} from 'lucide-react';
import {Link} from 'react-router-dom';

export default function Header({dark, toggle}) {
  return (
    <header className="nav wrap">
      <Link to="/" className="brand">
        <span className="brand-mark">A.</span>
        <span>PORTFOLIO<span className="brand-dot">.</span></span>
      </Link>
      <nav>
        <a href="/#work">Work</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </nav>
      <div className="nav-actions">
        <a className="resume-small" href="/Adil_Resume.pdf" download><Download size={14}/> Resume</a>
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle colour theme" aria-pressed={dark}>
          {dark ? <Sun size={17}/> : <Moon size={17}/>}
        </button>
      </div>
    </header>
  );
}
