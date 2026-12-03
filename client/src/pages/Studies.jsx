import React from 'react';
import { ArrowRight, ArrowUpRight, Building2, Home as HomeIcon, Sun } from 'lucide-react';
import { solarStudies } from '../data/solarStudies';

const icons = [HomeIcon, Building2, Sun];

export default function Studies({ onNavigate }) {
  return (
    <main className="s2-page-shell s2-studies-page">
      <section className="s2-page-hero s2-studies-hero"><div className="s2-page-wrap"><span className="s2-page-eyebrow"><Sun size={14} /> SOLAR PLANNING EXAMPLES</span><h1>Explore the<br /><em>planning journey.</em></h1><p>These conceptual examples show how a solar plan can take shape. They are demonstrations—not customer projects, installations or promised results.</p></div></section>
      <section className="s2-page-section"><div className="s2-page-wrap"><div className="s2-study-notice"><span><Sun size={18} /></span><p><b>All examples on this page are conceptual.</b> No real clients, project outcomes or savings figures are presented.</p></div><div className="s2-study-grid">{solarStudies.map((study, index) => { const Icon = icons[index % icons.length]; return <article className={`s2-study-card s2-study-card-${index + 1}`} key={study.slug}><div className="s2-study-art"><span className="s2-study-art-index">{String(index + 1).padStart(2, '0')}</span><span className="s2-study-icon"><Icon size={25} /></span><div className="s2-study-sun" /><div className="s2-study-roof"><i /><i /><i /><i /><i /><i /></div><span className="s2-study-label">{study.label}</span></div><div className="s2-study-card-copy"><div className="s2-page-eyebrow">{study.category}</div><h2>{study.title}</h2><p>{study.summary}</p><button className="s2-page-text-link" type="button" onClick={() => onNavigate('study', { slug: study.slug })}>View planning example <ArrowRight size={16} /></button></div></article>; })}</div></div></section>
    </main>
  );
}
