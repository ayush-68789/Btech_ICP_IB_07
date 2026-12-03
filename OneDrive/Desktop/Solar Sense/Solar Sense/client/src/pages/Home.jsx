import React, { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BatteryCharging, Building2, Calculator,
  Check, ChevronDown, CircleHelp, Home as HomeIcon, IndianRupee, MapPin,
  MoveUpRight, ShieldCheck, Sun, Trees, Zap
} from 'lucide-react';
import { useEstimation } from '../context/EstimationContext';

const services = [
  { icon: HomeIcon, title: 'Homes & rooftops', text: 'Right-sized systems for your monthly use, roof and budget.' },
  { icon: Building2, title: 'Commercial spaces', text: 'Practical solar planning for offices, retail and institutions.' },
  { icon: BatteryCharging, title: 'Energy storage', text: 'Explore backup options for the loads that matter to you.' },
];

const faqs = [
  ['Will solar work on my roof?', 'Roof orientation, usable area, shade and local sunlight all matter. Start with the roof mapper for an early fit check; an on-site survey is needed before a final design.'],
  ['How much will installation cost?', 'Costs depend on system size, equipment, roof conditions and local rules. The estimator gives an indicative range and shows its assumptions; request a site visit for a firm quote.'],
  ['Are savings and subsidy guaranteed?', 'No. The figures are planning estimates, not a guarantee. Eligibility and current subsidy rules should be confirmed through the official portal and during a site assessment.'],
  ['What happens after I request a quote?', 'A solar advisor can review your requirements and coordinate a site assessment. You can also use the estimate without submitting contact details.'],
];

function RoofPreview() {
  return (
    <div className="ss-preview" aria-label="Illustrative solar planning dashboard preview">
      <div className="ss-preview-top">
        <div className="ss-window-dots"><i /><i /><i /></div>
        <span className="ss-preview-address"><span className="ss-live-dot" /> ROOF STUDY <span>·</span> SAMPLE VIEW</span>
        <span className="ss-preview-menu">•••</span>
      </div>
      <div className="ss-preview-body">
        <div className="ss-preview-map">
          <div className="ss-map-label"><MapPin size={13} /> Sample roof layout</div>
          <div className="ss-map-grid" />
          <div className="ss-roof-shape">
            {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
          </div>
          <div className="ss-map-scale">N ↑</div>
        </div>
        <div className="ss-preview-side">
          <span className="ss-eyebrow">YOUR ROOF, AT A GLANCE</span>
          <h3>Start with what your home needs.</h3>
          <p>Outline a roof and compare an early solar plan to your electricity use.</p>
          <div className="ss-plan-line"><span><Sun size={14} /> System sizing</span><b>Usage-led</b></div>
          <div className="ss-plan-line"><span><IndianRupee size={14} /> Cost view</span><b>Range shown</b></div>
          <div className="ss-plan-line"><span><ShieldCheck size={14} /> Next step</span><b>Site survey</b></div>
          <div className="ss-preview-note"><CircleHelp size={14} /> Illustrative only. Actual production and cost depend on your site.</div>
        </div>
      </div>
    </div>
  );
}

export default function Home({ onStartEstimate, onExploreBrands }) {
  const { resetFlow, recalculateFromConsumption } = useEstimation();
  const [bill, setBill] = useState('3000');
  const [faqOpen, setFaqOpen] = useState(0);

  const startEstimate = async (withBill = false) => {
    resetFlow();
    if (withBill) {
      const monthlyUnits = Math.max(1, Math.round((Number(bill) || 3000) / 8));
      await recalculateFromConsumption('monthly_units', monthlyUnits, 8);
    }
    onStartEstimate();
  };

  return (
    <main className="ss-home">
      <section className="ss-hero">
        <div className="ss-hero-glow" />
        <div className="ss-wrap ss-hero-grid">
          <div className="ss-hero-copy">
            <div className="ss-kicker"><span className="ss-kicker-icon"><Sun size={14} /></span> SOLAR, PLANNED AROUND YOU</div>
            <h1>Make your roof<br />work <em>smarter.</em></h1>
            <p className="ss-hero-lede">Get a clear first look at solar for your home. Map your roof, size a system around your usage and understand the numbers before you speak with an installer.</p>
            <div className="ss-hero-actions">
              <button className="ss-button ss-button-dark" onClick={() => startEstimate()} type="button">Map my roof <ArrowRight size={17} /></button>
              <a className="ss-text-link" href="#how-it-works">See how it works <MoveUpRight size={15} /></a>
            </div>
            <div className="ss-trust-line"><span><Check size={14} /> No-cost first estimate</span><span><Check size={14} /> No commitment</span><span><Check size={14} /> Your assumptions, visible</span></div>
          </div>
          <div className="ss-hero-visual">
            <div className="ss-visual-orbit ss-orbit-one" /><div className="ss-visual-orbit ss-orbit-two" />
            <div className="ss-sun-disc"><Sun size={21} /></div>
            <RoofPreview />
            <div className="ss-floating-tag"><span className="ss-tag-icon"><Zap size={15} /></span><span><b>Usage first</b><small>Fit the plan to your home</small></span></div>
            <div className="ss-floating-tag ss-tag-bottom"><span className="ss-tag-icon ss-tag-leaf"><Trees size={15} /></span><span><b>Clear estimates</b><small>Review before you decide</small></span></div>
          </div>
        </div>
        <div className="ss-wrap ss-proof-strip"><span>PLAN WITH CLARITY</span><i /><span>UNDERSTAND THE FIT</span><i /><span>CHOOSE YOUR NEXT STEP</span></div>
      </section>

      <section className="ss-intro-section" id="how-it-works">
        <div className="ss-wrap">
          <div className="ss-section-heading"><span className="ss-overline">A BETTER STARTING POINT</span><h2>Good solar decisions begin<br className="desktop-only" /> with better information.</h2><p>Get answers to the first three questions before you commit: <strong>Will it fit? What might it cost? What could it save?</strong></p></div>
          <div className="ss-steps">
            <article className="ss-step"><span className="ss-step-number">01</span><div className="ss-step-icon"><MapPin size={21} /></div><h3>Map your roof</h3><p>Search for your address and draw the usable roof area on satellite imagery.</p><span className="ss-step-foot">A first-pass fit check</span></article>
            <article className="ss-step"><span className="ss-step-number">02</span><div className="ss-step-icon"><Calculator size={21} /></div><h3>See your estimate</h3><p>Use your bill or units to explore system size, generation and an indicative cost range.</p><span className="ss-step-foot">Assumptions are visible</span></article>
            <article className="ss-step"><span className="ss-step-number">03</span><div className="ss-step-icon"><BadgeCheck size={21} /></div><h3>Plan a site visit</h3><p>When you’re ready, share your details so an advisor can help with the next step.</p><span className="ss-step-foot">You choose when to connect</span></article>
          </div>
        </div>
      </section>

      <section className="ss-calculator-band">
        <div className="ss-wrap ss-calculator-grid">
          <div><span className="ss-overline ss-overline-light">A QUICK FIRST LOOK</span><h2>Start with your electricity bill.</h2><p>Give us a rough monthly amount. We’ll use it to prefill your solar estimate so you can see how the planning flow works.</p><div className="ss-calc-foot"><ShieldCheck size={16} /> This is an indicative estimate, not an installation quote.</div></div>
          <form className="ss-bill-card" onSubmit={(event) => { event.preventDefault(); startEstimate(true); }}>
            <label htmlFor="monthly-bill">Average monthly electricity bill</label>
            <div className="ss-bill-input"><span>₹</span><input id="monthly-bill" type="number" min="100" step="100" value={bill} onChange={(event) => setBill(event.target.value)} aria-describedby="bill-hint" /><small>/ month</small></div>
            <p id="bill-hint">A rough amount is fine. You can change it in the calculator.</p>
            <button type="submit" className="ss-button ss-button-lime">Calculate my solar plan <ArrowRight size={17} /></button>
            <div className="ss-bill-assumption">Preview assumes ₹8 per unit for a quick starting point.</div>
          </form>
        </div>
      </section>

      <section className="ss-services-section">
        <div className="ss-wrap">
          <div className="ss-section-row"><div><span className="ss-overline">SOLAR FOR DIFFERENT NEEDS</span><h2>Built around the way<br className="desktop-only" /> you use energy.</h2></div><button type="button" className="ss-outline-button" onClick={onExploreBrands}>Explore equipment <ArrowUpRight size={16} /></button></div>
          <div className="ss-services-grid">{services.map(({ icon: Icon, title, text }) => <article className="ss-service-card" key={title}><span className="ss-service-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p><button type="button" onClick={() => startEstimate()} aria-label={`Start an estimate for ${title}`}>Explore this option <ArrowRight size={15} /></button></article>)}</div>
        </div>
      </section>

      <section className="ss-clarity-section"><div className="ss-wrap ss-clarity-grid"><div className="ss-clarity-visual"><div className="ss-clarity-card"><span className="ss-overline">A NOTE ON ESTIMATES</span><div className="ss-clarity-rule" /><div className="ss-clarity-row"><span>Planning estimate</span><span className="ss-estimate-pill">Indicative</span></div><div className="ss-clarity-row"><span>Final system design</span><span>After site survey</span></div><div className="ss-clarity-row"><span>Subsidy eligibility</span><span>Confirm current rules</span></div><div className="ss-clarity-foot"><ShieldCheck size={16} /> Clear inputs make a better conversation.</div></div></div><div className="ss-clarity-copy"><span className="ss-overline">STRAIGHT ANSWERS, NO SURPRISES</span><h2>Useful estimates.<br /><em>Honest assumptions.</em></h2><p>Solar output, project cost and subsidy eligibility vary by location and property. We show a range for early planning and explain what needs to be checked on site.</p><ul><li><Check size={16} /> See how your usage shapes system size</li><li><Check size={16} /> Understand which assumptions affect savings</li><li><Check size={16} /> Confirm final numbers with a site assessment</li></ul><button className="ss-text-link ss-link-green" type="button" onClick={() => startEstimate()}>Build my estimate <ArrowRight size={16} /></button></div></div></section>

      <section className="ss-faq-section"><div className="ss-wrap ss-faq-grid"><div><span className="ss-overline">GOOD TO KNOW</span><h2>Questions before<br />you get started?</h2><p>Here’s what to expect from an early solar plan.</p><button className="ss-outline-button" type="button" onClick={() => startEstimate()}>Try the solar planner <ArrowRight size={16} /></button></div><div className="ss-faq-list">{faqs.map(([question, answer], index) => <article className={`ss-faq-item ${faqOpen === index ? 'is-open' : ''}`} key={question}><button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}><span>{question}</span><ChevronDown size={18} /></button>{faqOpen === index && <p>{answer}</p>}</article>)}</div></div></section>

      <section className="ss-last-cta"><div className="ss-wrap ss-last-cta-inner"><div><span className="ss-overline ss-overline-light">YOUR NEXT STEP CAN BE A SMALL ONE</span><h2>See what solar could look like for you.</h2><p>Explore a plan at your own pace. No phone call required to get started.</p></div><button className="ss-button ss-button-lime" onClick={() => startEstimate()} type="button">Start my roof check <ArrowRight size={17} /></button></div></section>
    </main>
  );
}
