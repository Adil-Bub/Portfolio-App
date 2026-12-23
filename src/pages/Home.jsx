import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Cloud, Database, Download, Workflow} from 'lucide-react';
import ContactSection from '../components/ContactSection.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import projects from '../data/projects/index.js';

const ledePrefix = "Hello, I'm ";
const ledeName = 'Adil';
const ledeSuffix = ' — a software engineer building reliable systems, useful products and everything in between.';
const ledeLength = ledePrefix.length + ledeName.length + ledeSuffix.length;

function NetworkGraphic() {
  return (
    <div className="art-graphic">
      <svg className="network-lines" viewBox="0 0 358 288" aria-hidden="true" focusable="false">
        <defs>
          <filter id="signal-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="2.8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <path className="connection-base" d="M81 69 C132 31 225 31 276 69"/>
        <path className="connection-base" d="M276 69 C340 110 317 204 179 239"/>
        <path className="connection-base" d="M179 239 C41 204 18 110 81 69"/>
        <path className="connection-flow flow-one" d="M81 69 C132 31 225 31 276 69"/>
        <path className="connection-flow flow-two" d="M276 69 C340 110 317 204 179 239"/>
        <path className="connection-flow flow-three" d="M179 239 C41 204 18 110 81 69"/>
        <circle className="signal-dot signal-one" r="4.5" filter="url(#signal-glow)">
          <animateMotion dur="2.15s" repeatCount="indefinite" path="M81 69 C132 31 225 31 276 69"/>
        </circle>
        <circle className="signal-dot signal-two" r="4.5" filter="url(#signal-glow)">
          <animateMotion dur="2.45s" begin="-.8s" repeatCount="indefinite" path="M276 69 C340 110 317 204 179 239"/>
        </circle>
        <circle className="signal-dot signal-three" r="4.5" filter="url(#signal-glow)">
          <animateMotion dur="2.3s" begin="-1.1s" repeatCount="indefinite" path="M179 239 C41 204 18 110 81 69"/>
        </circle>
      </svg>
      <div className="graphic-node node-a"><Database size={20}/></div>
      <div className="graphic-node node-b"><Workflow size={20}/></div>
      <div className="graphic-node node-c"><Cloud size={20}/></div>
    </div>
  );
}

function Hero() {
  const [visibleChars, setVisibleChars] = useState(() => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? ledeLength : 0
  ));

  useEffect(() => {
    if (visibleChars >= ledeLength) return;

    const timeoutId = window.setTimeout(() => {
      setVisibleChars(count => Math.min(count + 1, ledeLength));
    }, 28);

    return () => window.clearTimeout(timeoutId);
  }, [visibleChars]);

  const visibleNameLength = Math.max(0, Math.min(ledeName.length, visibleChars - ledePrefix.length));
  const visibleSuffixLength = Math.max(0, visibleChars - ledePrefix.length - ledeName.length);

  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> OPEN TO WHAT'S NEXT <span className="eyebrow-line"/></div>
        <h1>Engineering<br/><em>thoughtfully.</em></h1>
        <p className="hero-lede" aria-label={`${ledePrefix}${ledeName}${ledeSuffix}`}>
          <span aria-hidden="true">
            {ledePrefix.slice(0, visibleChars)}
            {visibleNameLength > 0 && <strong>{ledeName.slice(0, visibleNameLength)}</strong>}
            {ledeSuffix.slice(0, visibleSuffixLength)}
            {visibleChars < ledeLength && <span className="typing-cursor"/>}
          </span>
        </p>
        <div className="hero-cta">
          <a className="button primary" href="#work">Explore my work <ArrowUpRight size={16}/></a>
          <a className="button quiet" href="/resume.pdf" download><Download size={16}/> Download resume</a>
        </div>
        <div className="hero-meta">
          <span>BASED IN INDIA</span><span className="meta-divider"/>
          <span>4+ YEARS EXPERIENCE</span><span className="meta-divider"/>
          <span>SOFTWARE ENGINEERING</span>
        </div>
      </div>
      <div className="hero-art">
        <div className="art-orbit orbit-one"/>
        <div className="art-orbit orbit-two"/>
        <div className="art-card">
          <div className="art-card-top"><span>ENGINEERING NOTES</span></div>
          <NetworkGraphic/>
          <div className="art-card-bottom">
            <span>BUILD · ITERATE · IMPROVE</span>
            <span className="art-card-footer-meta"><span className="mini-spark">✳</span><span>№ 001</span></span>
          </div>
        </div>
        <div className="floating-note note-top">Curious by default <span>↗</span></div>
        <div className="floating-note note-bottom"><span className="note-hash" aria-hidden="true">#</span> Systems-minded engineer</div>
      </div>
    </section>
  );
}

function IntroStrip() {
  return (
    <section className="intro-strip">
      <div className="wrap intro-inner">
        <span className="strip-label">CURRENTLY</span>
        <p>Senior Software Engineer <span className="intro-at">at</span> <span className="company-lockup"><img src="/wells-fargo-logo.png" alt="" className="company-logo"/><strong>Wells Fargo</strong></span></p>
        <span className="strip-note">Building for scale, reliability & impact.</span>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section className="section wrap" id="work">
      <div className="section-heading">
        <div>
          <div className="eyebrow">A SELECTION OF MY WORK</div>
          <h2>Things I've <em>worked on.</em></h2>
        </div>
        <span className="section-count">{String(projects.length).padStart(2, '0')} PROJECTS <span>↘</span></span>
      </div>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.slug} project={project}/>)}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="wrap about-grid">
        <div>
          <div className="eyebrow">A LITTLE ABOUT ME</div>
          <h2>Good engineering<br/>is <em>invisible</em><br/>when it works.</h2>
        </div>
        <div className="about-copy">
          <p className="about-lede">I enjoy working on the systems people depend on — from backend services and integrations to tools that make everyday work better.</p>
          <p>I'm a software engineer who enjoys understanding how things work beneath the surface, solving problems that aren't always straightforward, and turning complex requirements into reliable, practical solutions.</p>
          <p>Over the years, I've worked across distributed systems, enterprise applications, cloud infrastructure and full-stack development. More recently, I've been exploring how AI and agentic systems can make software more capable and everyday workflows more intuitive.</p>
          <p>I believe good engineering is as much about the decisions behind the code as the code itself. It's about building things that are dependable, thoughtfully designed and genuinely useful.</p>
          <div className="eyebrow skill-label">WHAT I ENJOY WORKING ON</div>
          <div className="skill-cloud">
            <span>Backend engineering</span>
            <span>Distributed systems</span>
            <span>AI & agentic applications</span>
            <span>Cloud infrastructure</span>
            <span>Full-stack development</span>
            <span>Performance & reliability</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero/>
      <IntroStrip/>
      <WorkSection/>
      <AboutSection/>
      <ContactSection/>
    </main>
  );
}
