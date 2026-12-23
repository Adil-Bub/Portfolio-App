import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import HighlightedText from './HighlightedText.jsx';

export default function ProjectCard({project}) {
  const Icon = project.icon;

  return (
    <Link className="project-card" to={`/projects/${project.slug}`}>
      <div className={`project-visual ${project.accent}`}>
        <div className="visual-top">
          <span>PROJECT / {project.number}</span>
          <ArrowUpRight size={18}/>
        </div>
        <div className="visual-icon"><Icon size={42} strokeWidth={1.2}/></div>
        <div className="visual-bottom">
          <span>{project.type}</span>
          <span>↗</span>
        </div>
      </div>
      <div className="project-info">
        <div className="project-meta">
          <span>{project.year}</span>
          <span className="placeholder-tag">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p><HighlightedText text={project.summary}/></p>
        <div className="tag-row">
          {project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </Link>
  );
}
