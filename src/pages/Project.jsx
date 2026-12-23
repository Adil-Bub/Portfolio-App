import React, {useEffect} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Zap} from 'lucide-react';
import {Link, Navigate, useLocation, useParams} from 'react-router-dom';
import projects from '../data/projects/index.js';
import HighlightedText from '../components/HighlightedText.jsx';

const projectSlugAliases = {
  'microservices-ecosystem': 'agentic-ai-customer-servicing',
  'platform-reliability': 'enterprise-sftp-platform',
  'internal-initiatives-dashboard': 'initiatives-dashboard'
};

function updateMeta(selector, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', content);
}

function ProjectHero({project}) {
  const Icon = project.icon;

  return (
    <div className={`project-hero ${project.accent}`}>
      <div className="project-hero-top">
        <span>PROJECT / {project.number}</span>
        <span>CASE STUDY · {project.status}</span>
      </div>
      <Icon size={64} strokeWidth={1.1}/>
      <div>
        <div className="eyebrow">{project.type}</div>
        <h1>{project.title}</h1>
        <p><HighlightedText text={project.summary}/></p>
      </div>
    </div>
  );
}

function MetricCards({metrics}) {
  return (
    <div className="case-metrics">
      {metrics.map(metric => (
        <div key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  );
}

function ArchitectureFlow({steps}) {
  return (
    <div className="architecture-flow" aria-label="High-level processing workflow">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <div>{step}</div>
          {index < steps.length - 1 && <ArrowRight aria-hidden="true" size={16}/>}
        </React.Fragment>
      ))}
    </div>
  );
}

function AgentNetwork({network}) {
  return (
    <div className="agent-network" aria-label="Agentic AI system architecture">
      <div className="agent-network-request">{network.request}</div>
      <ArrowDown aria-hidden="true" size={18}/>
      <div className="agent-network-orchestrator">
        <strong>{network.orchestrator.title}</strong>
        <span>{network.orchestrator.description}</span>
      </div>
      <div className="agent-network-agents">
        {network.agents.map(agent => (
          <div key={agent.title}>
            <strong>{agent.title}</strong>
            <span>{agent.description}</span>
          </div>
        ))}
      </div>
      <ArrowDown aria-hidden="true" size={18}/>
      <div className="agent-network-integration">
        <strong>{network.integration.title}</strong>
        <span>{network.integration.description}</span>
      </div>
      <ArrowDown aria-hidden="true" size={18}/>
      <div className="agent-network-systems">
        {network.systems.map(system => <span key={system}>{system}</span>)}
      </div>
    </div>
  );
}

function Subsection({content}) {
  return (
    <div className="case-subsection">
      <h3>{content.title}</h3>
      {content.paragraphs?.map(paragraph => <p key={paragraph}><HighlightedText text={paragraph}/></p>)}
      {content.bullets && (
        <ul>{content.bullets.map(item => <li key={item}><HighlightedText text={item}/></li>)}</ul>
      )}
      {content.metrics && <MetricCards metrics={content.metrics}/>}
      {content.callout && (
        <div className="case-callout">
          <span>{content.callout.label}</span>
          <strong><HighlightedText text={content.callout.text}/></strong>
        </div>
      )}
    </div>
  );
}

function CaseStudy({project}) {
  if (project.caseStudy) {
    const {sections} = project.caseStudy;

    return (
      <div className="case-layout">
        <nav className="case-nav" aria-label="Case study sections">
          <span className="aside-label">ON THIS PAGE</span>
          {sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.eyebrow.split(' / ')[1]}</a>)}
        </nav>
        <article className="case-content">
          {sections.map(section => (
            <section id={section.id} key={section.id}>
              <div className="eyebrow">{section.eyebrow}</div>
              <h2>{section.title}</h2>
              {section.paragraphs?.map(paragraph => <p key={paragraph}><HighlightedText text={paragraph}/></p>)}
              {section.flow && <ArchitectureFlow steps={section.flow}/>}
              {section.agentNetwork && <AgentNetwork network={section.agentNetwork}/>}
              {section.bullets && (
                <ul>{section.bullets.map(item => <li key={item}><HighlightedText text={item}/></li>)}</ul>
              )}
              {section.metrics && <MetricCards metrics={section.metrics}/>}
              {section.callout && (
                <div className="case-callout">
                  <span>{section.callout.label}</span>
                  <strong><HighlightedText text={section.callout.text}/></strong>
                </div>
              )}
              {section.subsections?.map(subsection => <Subsection key={subsection.title} content={subsection}/>)}
              {section.highlights && (
                <div className="case-highlights">
                  <h3>{section.highlightsTitle || 'Engineering impact'}</h3>
                  <ul>{section.highlights.map(item => <li key={item}><HighlightedText text={item}/></li>)}</ul>
                </div>
              )}
              {section.stackGroups && (
                <div className="stack-groups">
                  {section.stackGroups.map(group => (
                    <div key={group.title}>
                      <h3>{group.title}</h3>
                      <div className="tag-row large">
                        {group.items.map(item => <span key={item}>{item}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </article>
      </div>
    );
  }

  return (
    <div className="case-layout">
      <nav className="case-nav" aria-label="Case study sections">
        <span className="aside-label">ON THIS PAGE</span>
        <a href="#overview">Overview</a>
        <a href="#challenge">The challenge</a>
        <a href="#approach">Approach & architecture</a>
        <a href="#impact">Impact</a>
        <a href="#stack">Technology</a>
      </nav>
      <article className="case-content">
        <div className="case-note"><Zap size={17}/> This is a content placeholder. We'll replace it with your real project story and measurable achievements.</div>
        <section id="overview">
          <div className="eyebrow">01 / OVERVIEW</div>
          <h2>What is this project?</h2>
          <p>Describe the product or system, who uses it, the business context and why it matters. Keep confidential implementation details out of the public version.</p>
        </section>
        <section id="challenge">
          <div className="eyebrow">02 / THE CHALLENGE</div>
          <h2>The problem worth solving.</h2>
          <p>Document the original problem, constraints, scale, reliability requirements and the consequences of getting it wrong.</p>
          <ul>
            <li>What was difficult or inefficient?</li>
            <li>What constraints did the team have?</li>
            <li>What made this an interesting engineering problem?</li>
          </ul>
        </section>
        <section id="approach">
          <div className="eyebrow">03 / APPROACH</div>
          <h2>How it was engineered.</h2>
          <p>Explain your role, key design decisions, architecture, integrations, failure handling and the trade-offs you considered.</p>
          <div className="architecture-placeholder">
            <div>PRODUCER / SOURCE</div><span>→</span>
            <div>PROCESSING LAYER</div><span>→</span>
            <div>CONSUMER / OUTPUT</div>
          </div>
        </section>
        <section id="impact">
          <div className="eyebrow">04 / OUTCOME</div>
          <h2>What changed because of it?</h2>
          <p>Add verified metrics where possible: throughput, processing time, availability, manual effort saved, incidents reduced or business reach.</p>
          <div className="metric-placeholders">
            <div><strong>XX%</strong><span>Efficiency improvement</span></div>
            <div><strong>XX</strong><span>Services supported</span></div>
            <div><strong>24/7</strong><span>Operational context</span></div>
          </div>
        </section>
        <section id="stack">
          <div className="eyebrow">05 / TECHNOLOGY</div>
          <h2>Tools of the trade.</h2>
          <div className="tag-row large">
            {project.tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </section>
      </article>
    </div>
  );
}

export default function Project() {
  const {slug: requestedSlug} = useParams();
  const location = useLocation();
  const slug = projectSlugAliases[requestedSlug] || requestedSlug;
  const project = projects.find(item => item.slug === slug);
  const title = project ? `${project.title} | Adil Ahmed` : 'Project not found | Adil Ahmed';
  const description = project
    ? project.summary
    : 'The requested project could not be found. Explore the software engineering projects in Adil Ahmed’s portfolio.';

  useEffect(() => {
    document.title = title;
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);

    return () => {
      document.title = 'Adil Ahmed | Software Engineer Portfolio';
      updateMeta(
        'meta[name="description"]',
        'Software engineering portfolio of Adil Ahmed — selected projects, systems and experience.'
      );
      updateMeta('meta[property="og:title"]', 'Adil Ahmed | Software Engineer Portfolio');
      updateMeta(
        'meta[property="og:description"]',
        'Selected software engineering projects, systems and experience.'
      );
    };
  }, [description, location.pathname, title]);

  if (projectSlugAliases[requestedSlug]) {
    return <Navigate to={`/projects/${slug}`} replace/>;
  }

  if (!project) {
    return (
      <main className="project-page project-not-found wrap">
        <div className="eyebrow">404 / PROJECT NOT FOUND</div>
        <h1>That project isn’t here.</h1>
        <p>The link may be outdated, or the project may have moved.</p>
        <Link to="/" className="back-link"><ArrowLeft size={15}/> Back to portfolio</Link>
      </main>
    );
  }

  return (
    <main className="project-page wrap">
      <Link to="/" className="back-link"><ArrowLeft size={15}/> Back to overview</Link>
      <ProjectHero project={project}/>
      <CaseStudy project={project}/>
      <div className="next-project">
        <span>KEEP EXPLORING</span>
        <Link to="/#work">View all projects <ArrowUpRight size={16}/></Link>
      </div>
    </main>
  );
}
