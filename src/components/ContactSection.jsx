import React from 'react';
import {ArrowUpRight, Github, Linkedin, Mail} from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="contact-section wrap" id="contact">
      <div>
        <div className="eyebrow">HAVE A GOOD PROBLEM?</div>
        <h2>Let's make<br/><em>something work.</em></h2>
      </div>
      <div className="contact-right">
        <p>Interested in engineering roles, interesting problems and conversations with people who care about building things well.</p>
        <a className="button primary" href="mailto:hello@example.com">Get in touch <ArrowUpRight size={16}/></a>
        <div className="socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
          <a href="mailto:hello@example.com"><Mail size={16}/> Email</a>
        </div>
      </div>
    </section>
  );
}
