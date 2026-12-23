import React, {useEffect, useState} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import RouteContact from '../components/RouteContact.jsx';
import ScrollToTop from '../components/ScrollToTop.jsx';
import Home from '../pages/Home.jsx';
import Project from '../pages/Project.jsx';

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <div className="site-shell">
        <Header dark={dark} toggle={() => setDark(!dark)}/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/projects/:slug" element={<Project/>}/>
          <Route path="*" element={<Home/>}/>
        </Routes>
        <RouteContact/>
        <Footer/>
      </div>
    </BrowserRouter>
  );
}
