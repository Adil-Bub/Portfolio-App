import React from 'react';
import {Link} from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer wrap">
      <Link to="/" className="brand">
        <span className="brand-mark">A.</span>
        <span>PORTFOLIO<span className="brand-dot">.</span></span>
      </Link>
      <span>DESIGNED TO SHOW THE WORK. © 2026</span>
      <a href="#top">BACK TO TOP ↑</a>
    </footer>
  );
}
