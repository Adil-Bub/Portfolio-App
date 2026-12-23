import React from 'react';
import {ArrowUpRight, Github, Linkedin, Mail, MessageCircle} from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="contact-section wrap" id="contact">
      <div>
        <div className="eyebrow">HAVE A GOOD PROBLEM?</div>
        <h2>Let's make<br/><em>something work.</em></h2>
      </div>
      <div className="contact-right">
        <p>Interested in engineering roles, interesting problems and conversations with people who care about building things well.</p>
        <a className="button primary" href="mailto:adilahmed1090@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
        <div className="socials">
          <a href="https://github.com/Adil-Bub/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          <a href="https://www.linkedin.com/in/adilbub/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          <a href="mailto:adilahmed1090@gmail.com"><Mail size={16}/> Email</a>
          <a href="https://wa.me/918420605026" target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
