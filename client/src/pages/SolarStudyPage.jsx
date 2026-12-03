import React from 'react';
import { ArrowLeft, ArrowRight, Check, MapPin, ShieldCheck, Sun } from 'lucide-react';
import { solarStudies } from '../data/solarStudies';

export default function SolarStudyPage({ slug, onNavigate, onStartEstimate }) {
  const index = solarStudies.findIndex((item) => item.slug === slug);
  const study = solarStudies[index];
  if (!study) return <main className="s2-page-shell s2-not-found"><div><span className="s2-page-eyebrow">PLANNING EXAMPLE NOT FOUND</span><h1>Let’s get you<br /><em>back on track.</em></h1><button className="s2-page-button" onClick={() => onNavigate('studies')}>See all examples <ArrowRight size={16} /></button></div></main>;

  const next = solarStudies[(index + 1) % solarStudies.length];
  return (
    <main className="s2-page-shell s2-study-detail">
      <section className="s2-page-hero"><div className="s2-page-wrap"><button className="s2-back-link" type="button" onClick={() => onNavigate('studies')}><ArrowLeft size={15} /> All planning examples</button><span className="s2-page-eyebrow"><Sun size={14} /> {study.category} · {study.label}</span><h1>{study.title}</h1><p>{study.summary}</p><div className="s2-concept-badge"><ShieldCheck size={15} /> Conceptual example · not a completed installation</div></div></section>
      <section className="s2-page-section"><div className="s2-page-wrap s2-detail-grid"><aside className="s2-detail-aside"><div className="s2-detail-art"><div className="s2-study-sun" /><div className="s2-study-roof"><i /><i /><i /><i /><i /><i /></div><span><MapPin size={14} /> Illustrative property</span></div><div className="s2-detail-tools"><span className="s2-page-eyebrow">TOOLS IN THIS WALK-THROUGH</span>{study.tools.map((tool) => <div key={tool}><Check size={15} />{tool}</div>)}</div></aside><div className="s2-detail-copy"><div><span className="s2-page-eyebrow">THE PLANNING QUESTION</span><h2>Challenge</h2><p>{study.challenge}</p></div><div><span className="s2-page-eyebrow">A CAREFUL FIRST PASS</span><h2>Planning direction</h2><p>{study.direction}</p></div><div><span className="s2-page-eyebrow">HOW TO APPROACH IT</span><h2>Step by step</h2><ol>{study.approach.map((step, stepIndex) => <li key={step}><span>{String(stepIndex + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div><p className="s2-detail-disclaimer"><ShieldCheck size={16} /> Example only. Site conditions, current rules, equipment and installer assessment determine any final design and quote.</p></div></div></section>
      <section className="s2-next-study"><div className="s2-page-wrap"><span className="s2-page-eyebrow">NEXT PLANNING EXAMPLE</span><h2>{next.title}</h2><button className="s2-page-button" type="button" onClick={() => onNavigate('study', { slug: next.slug })}>Explore next example <ArrowRight size={16} /></button><button className="s2-page-text-link" type="button" onClick={onStartEstimate}>Or start your own estimate <ArrowRight size={15} /></button></div></section>
    </main>
  );
}
