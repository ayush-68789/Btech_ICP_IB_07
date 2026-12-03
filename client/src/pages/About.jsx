import React from 'react';
import { ArrowRight, ArrowUpRight, Check, Compass, Handshake, Lightbulb, ShieldCheck, Sun, Wrench } from 'lucide-react';
import Testimonials from '../components/community/Testimonials';

const values = [
  { icon: Compass, number: '01', title: 'Clarity', text: 'Make assumptions visible so people can understand what an early estimate can—and cannot—tell them.' },
  { icon: Lightbulb, number: '02', title: 'Curiosity', text: 'Use practical tools and thoughtful guidance to make solar planning easier to explore.' },
  { icon: ShieldCheck, number: '03', title: 'Honesty', text: 'Treat costs, savings and eligibility as estimates until a site assessment confirms the details.' },
  { icon: Handshake, number: '04', title: 'Collaboration', text: 'Help homeowners, businesses and qualified installers start the next conversation with useful context.' },
  { icon: Wrench, number: '05', title: 'Craft', text: 'Build planning tools that are understandable, responsive and useful on the devices people have.' },
];

const roles = [
  ['Solar advisor', 'Helps people understand their options and prepare questions for a site visit.'],
  ['Energy analyst', 'Reviews usage patterns and explains the inputs behind early sizing.'],
  ['System designer', 'Confirms roof, equipment and installation details during a site assessment.'],
];

export default function About({ onNavigate, onStartEstimate }) {
  return (
    <main className="s2-page-shell s2-about-page">
      <section className="s2-page-hero">
        <div className="s2-page-wrap s2-page-hero-grid"><div><span className="s2-page-eyebrow"><Sun size={14} /> ABOUT SOLARSENSE</span><h1>Make solar<br />easier to <em>understand.</em></h1><p>We’re building a clearer first step for people exploring rooftop solar: start with your energy use, understand the assumptions, then decide what to do next.</p><button type="button" className="s2-page-button" onClick={onStartEstimate}>Explore a solar plan <ArrowRight size={17} /></button></div><div className="s2-about-orbit" aria-hidden="true"><span className="s2-about-sun"><Sun size={35} /></span><div className="s2-about-roof"><i /><i /><i /><i /><i /><i /></div><span className="s2-about-caption">A practical starting point</span></div></div>
      </section>

      <section className="s2-page-section s2-about-story"><div className="s2-page-wrap s2-about-story-grid"><div><span className="s2-page-eyebrow">OUR STORY</span><h2>Before an installer visit,<br />there are a few things<br />worth <em>figuring out.</em></h2></div><div><p>SolarSense brings roof mapping, usage-based sizing and indicative cost ranges into one guided planning experience. It helps turn the first questions into a more informed conversation.</p><p>The numbers are an early guide—not a promise of production, savings, subsidy or final installation cost. A qualified installer needs to assess the property and confirm the design.</p><div className="s2-about-proof"><span><Check size={16} /> Start with your own inputs</span><span><Check size={16} /> Review how estimates are formed</span><span><Check size={16} /> Choose when to take the next step</span></div></div></div></section>

      <section className="s2-page-section s2-values-section"><div className="s2-page-wrap"><div className="s2-page-heading"><div><span className="s2-page-eyebrow">WHAT WE BELIEVE</span><h2>Useful by design.<br /><em>Careful by default.</em></h2></div><p>These principles guide how SolarSense explains solar planning and how its tools should work.</p></div><div className="s2-value-list">{values.map(({ icon: Icon, number, title, text }) => <article className="s2-value-row" key={number}><span>{number}</span><i><Icon size={20} /></i><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="s2-page-section s2-team-section"><div className="s2-page-wrap"><div className="s2-page-heading"><div><span className="s2-page-eyebrow">THE PEOPLE AROUND THE PLAN</span><h2>Good guidance is<br />a <em>team effort.</em></h2></div><p>These sample role descriptions show how a solar planning journey can involve different expertise. They are not profiles of named SolarSense staff.</p></div><div className="s2-role-grid">{roles.map(([title, text], index) => <article className="s2-role-card" key={title}><span className="s2-role-sample">SAMPLE ROLE {String(index + 1).padStart(2, '0')}</span><div className="s2-role-avatar">{title.split(' ').map((part) => part[0]).join('')}</div><h3>{title}</h3><p>{text}</p><small>Illustrative profile · no named person</small></article>)}</div></div></section>

      <section className="s2-page-section s2-process-section"><div className="s2-page-wrap s2-process-grid"><div><span className="s2-page-eyebrow">OUR PLANNING PROCESS</span><h2>From first question<br />to <em>informed next step.</em></h2><p>SolarSense is designed to help people explore—not replace a property survey or professional installation advice.</p><button type="button" className="s2-page-text-link" onClick={() => onNavigate('studies')}>View conceptual planning examples <ArrowUpRight size={16} /></button></div><ol>{['Understand your electricity use', 'Explore an early system size', 'Check usable roof area', 'Review equipment and assumptions', 'Take the plan to a site survey'].map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}</ol></div></section>

      <div className="s2-page-wrap"><Testimonials /></div>
      <section className="s2-page-cta"><div className="s2-page-wrap s2-page-cta-inner"><div><span className="s2-page-eyebrow">START WITH WHAT YOU KNOW</span><h2>Let’s make the first<br />step <em>clearer.</em></h2></div><button type="button" className="s2-page-button" onClick={onStartEstimate}>Start a roof check <ArrowRight size={17} /></button></div></section>
    </main>
  );
}
