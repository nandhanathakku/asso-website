import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
const media = (url) => url ? (url.startsWith('http') ? url : `http://127.0.0.1:8000${url}`) : '';
export default function ProjectCard({project}) { return <article className="project-card">
  <div className="project-image">{project.cover_image ? <img src={media(project.cover_image)} alt={project.title}/> : <div className="image-placeholder">ASSO · Community Development</div>}<span className="status-pill">{project.status}</span></div>
  <div className="project-card-body"><p className="eyebrow">{project.category || 'Community initiative'}</p><h3>{project.title}</h3><p>{project.short_description || project.description?.slice(0,130)}</p><Link to={`/projects/${project.id}`} className="text-link">View project <ArrowUpRight size={16}/></Link></div>
</article>}
