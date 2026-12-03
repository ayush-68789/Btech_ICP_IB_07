import React, { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, Building2, Check,
  ChevronDown, CircleHelp, Home as HomeIcon, MapPin, ShieldCheck, Sun, Zap,
} from 'lucide-react';
import { useEstimation } from '../context/EstimationContext';

const services = [
  { icon: HomeIcon, number: '01', title: 'For your home', text: 'A roof-first plan shaped around your household’s energy use.' },
  { icon: Building2, number: '02', title: 'For your business', text: 'A clear starting point for offices, shops and institutions.' },
  { icon: BatteryCharging, number: '03', title: 'Add storage', text: 'Explore backup options for the energy you need after sunset.' },
];

const steps = [
  { number: '01', title: 'Find your roof', text: 'Search your address and mark the usable roof area on the map.' },
  { number: '02', title: 'Shape your plan', text: 'Use your bill or monthly units to size an early system estimate.' },
  { number: '03', title: 'Review the details', text: 'See the cost range, assumptions and next steps in one place.' },
];

const faqs = [
  ['Will solar work on my roof?', 'Roof orientation, usable area, shade and local sunlight all matter. Start with the roof mapper for an early fit check; an on-site survey is needed before a final design.'],
  ['How much will installation cost?', 'Costs depend on system size, equipment, roof conditions and local rules. The estimator gives an indicative range and shows its assumptions; request a site visit for a firm quote.'],
  ['Are savings and subsidy guaranteed?', 'No. The figures are planning estimates, not a guarantee. Eligibility and current subsidy rules should be confirmed through the official portal and during a site assessment.'],
  ['What happens after I request a quote?', 'A solar advisor can review your requirements and coordinate a site assessment. You can also use the estimate without submitting contact details.'],
];

function RoofIllustration() {
  return (
    <div className="s2-scene" aria-label="Illustration of a home roof ready for a solar plan" role="img">
      <div className="s2-scene-orbit s2-scene-orbit-a" />
      <div className="s2-scene-orbit s2-scene-orbit-b" />
      <div className="s2-scene-sun"><Sun size={23} strokeWidth={1.6} /></div>
      <div className="s2-scene-hill s2-scene-hill-back" />
      <div className="s2-scene-hill s2-scene-hill-front" />
      <div className="s2-house">
        <div className="s2-house-roof"><div className="s2-panels">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div></div>
        <div className="s2-house-body"><div className="s2-window" /><div className="s2-door" /><div className="s2-window s2-window-right" /></div>
      </div>
      <div className="s2-tree s2-tree-left"><i /><b /></div>
      <div className="s2-tree s2-tree-right"><i /><b /></div>
      <div className="s2-scene-chip s2-chip-top"><span><MapPin size={14} /></span><div><b>Roof study</b><small>Illustrative preview</small></div></div>
      <div className="s2-scene-chip s2-chip-bottom"><span><Zap size={15} /></span><div><b>Usage-led plan</b><small>Built around your home</small></div></div>
      <div className="s2-scene-caption">A clearer first step toward solar <ArrowUpRight size={14} /></div>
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
    <main className="s2-home">
      <section className="s2-hero">
        <div className="s2-hero-noise" aria-hidden="true" />
        <div className="s2-wrap s2-hero-grid">
          <div className="s2-hero-copy">
            <div className="s2-eyebrow s2-eyebrow-light"><span className="s2-pulse" /> ROOFTOP SOLAR, MADE CLEAR</div>
            <h1>Your roof<br />has a <em>brighter</em><br />next chapter.</h1>
            <p>See what solar could look like for your home. Map your roof, explore a plan around your electricity use, and understand the numbers before you decide.</p>
            <div className="s2-hero-actions">
              <button className="s2-button s2-button-lime" onClick={() => startEstimate()} type="button">Start your roof check <ArrowRight size={17} /></button>
              <a href="#s2-process" className="s2-hero-link">Explore the process <ArrowDown size={15} /></a>
            </div>
            <div className="s2-hero-note"><ShieldCheck size={16} /> Free to explore <i /> No commitment <i /> Assumptions shown</div>
          </div>
          <div className="s2-hero-art"><RoofIllustration /></div>
        </div>
        <div className="s2-wrap s2-hero-bottom"><span>LESS GUESSWORK</span><b /> <span>MORE CLARITY</span><b /> <span>YOUR NEXT STEP</span><span className="s2-hero-scroll">SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
      </section>

      <section className="s2-marquee" aria-label="SolarSense planning tools">
        <div className="s2-marquee-track"><span>ROOF MAPPING <Sun size={15} /></span><span>USAGE-BASED PLANS <Sun size={15} /></span><span>CLEAR COST RANGES <Sun size={15} /></span><span>NO-PRESSURE EXPLORATION <Sun size={15} /></span><span>ROOF MAPPING <Sun size={15} /></span><span>USAGE-BASED PLANS <Sun size={15} /></span></div>
      </section>

      <section className="s2-intro" id="how-it-works">
        <div className="s2-wrap s2-intro-grid">
          <div className="s2-section-mark"><span>01</span><i /></div>
          <div><div className="s2-eyebrow">A BETTER PLACE TO BEGIN</div><h2>Good decisions start<br />with <em>good information.</em></h2></div>
          <p>Solar can feel like a big decision. SolarSense helps you get oriented first—with a roof fit check, a usage-led estimate and clear notes on what still needs to be confirmed.</p>
        </div>
      </section>

      <section className="s2-process" id="s2-process">
        <div className="s2-wrap">
          <div className="s2-section-heading"><div><div className="s2-eyebrow">THREE STEPS, AT YOUR PACE</div><h2>From roof to<br /><em>real next steps.</em></h2></div><p>Start with a few details. You can explore the estimate without booking a call or sharing your contact information.</p></div>
          <div className="s2-steps">
            {steps.map(({ number, title, text }, index) => <article className="s2-step" key={number}><div className="s2-step-top"><span>{number}</span><div className="s2-step-icon">{index === 0 ? <MapPin /> : index === 1 ? <Sun /> : <ShieldCheck />}</div></div><h3>{title}</h3><p>{text}</p><div className="s2-step-line"><i style={{ '--step-progress': `${(index + 1) * 33}%` }} /></div></article>)}
          </div>
        </div>
      </section>

      <section className="s2-bill">
        <div className="s2-wrap s2-bill-grid">
          <div className="s2-bill-copy"><div className="s2-eyebrow s2-eyebrow-light">START WITH WHAT YOU KNOW</div><h2>Your electricity bill<br />is a <em>good first clue.</em></h2><p>Enter a rough monthly amount and we’ll use it to prefill the solar planner. You can adjust the details as you go.</p><div className="s2-bill-trust"><span><Check size={15} /> Quick estimate</span><span><Check size={15} /> Editable assumptions</span></div></div>
          <form className="s2-bill-card" onSubmit={(event) => { event.preventDefault(); startEstimate(true); }}>
            <div className="s2-bill-card-head"><span>YOUR STARTING POINT</span><span className="s2-card-sun"><Sun size={17} /></span></div>
            <label htmlFor="monthly-bill">Average monthly electricity bill</label>
            <div className="s2-bill-input"><span>₹</span><input id="monthly-bill" type="number" min="100" step="100" value={bill} onChange={(event) => setBill(event.target.value)} aria-describedby="bill-hint" /><small>per month</small></div>
            <p id="bill-hint">A rough amount is fine. You can change it later.</p>
            <button type="submit" className="s2-button s2-button-dark">Explore my solar plan <ArrowRight size={17} /></button>
            <div className="s2-bill-foot"><CircleHelp size={14} /> Uses ₹8 per unit as a starting assumption.</div>
          </form>
          <div className="s2-bill-decoration" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </section>

      <section className="s2-needs">
        <div className="s2-wrap">
          <div className="s2-needs-heading"><div><div className="s2-eyebrow">ONE TOOL, DIFFERENT ENERGY NEEDS</div><h2>Make the plan<br />fit <em>your world.</em></h2></div><button type="button" className="s2-outline-button" onClick={onExploreBrands}>Explore equipment <ArrowUpRight size={16} /></button></div>
          <div className="s2-needs-list">{services.map(({ icon: Icon, number, title, text }) => <article className="s2-need" key={number}><span className="s2-need-number">{number}</span><div className="s2-need-icon"><Icon size={22} /></div><div className="s2-need-copy"><h3>{title}</h3><p>{text}</p></div><button type="button" onClick={() => startEstimate()} aria-label={`Start an estimate: ${title}`}><ArrowUpRight size={20} /></button></article>)}</div>
        </div>
      </section>

      <section className="s2-honesty">
        <div className="s2-wrap s2-honesty-grid">
          <div className="s2-honesty-visual"><div className="s2-honesty-top"><span><i /> ESTIMATE NOTES</span><span>01 / 03</span></div><div className="s2-honesty-title">Clear about<br />what we know.</div><div className="s2-honesty-row"><span>System sizing</span><b>Based on your usage</b></div><div className="s2-honesty-row"><span>Project cost</span><b className="s2-honesty-range">Indicative range</b></div><div className="s2-honesty-row"><span>Final design</span><b>Confirm on site</b></div><div className="s2-honesty-foot"><ShieldCheck size={17} /> Early planning estimate · not an installation quote</div><div className="s2-honesty-orbit" /></div>
          <div className="s2-honesty-copy"><div className="s2-section-mark"><span>02</span><i /></div><div className="s2-eyebrow">NO MAGIC NUMBERS</div><h2>Useful estimates.<br /><em>Honest assumptions.</em></h2><p>Roof conditions, local sunlight, equipment and current rules all affect a final solar design. We’ll help you explore an early range and show what a site survey still needs to check.</p><ul><li><Check size={16} /> See how your energy use shapes system size</li><li><Check size={16} /> Review the assumptions behind your estimate</li><li><Check size={16} /> Know what needs an on-site confirmation</li></ul><button className="s2-inline-link" type="button" onClick={() => startEstimate()}>Build an estimate <ArrowRight size={16} /></button></div>
        </div>
      </section>

      <section className="s2-faq">
        <div className="s2-wrap s2-faq-grid"><div><div className="s2-section-mark"><span>03</span><i /></div><div className="s2-eyebrow">GOOD TO KNOW</div><h2>Questions before<br />you get <em>started?</em></h2><p>Here’s what to expect from an early solar plan.</p><button className="s2-outline-button" type="button" onClick={() => startEstimate()}>Try the solar planner <ArrowRight size={16} /></button></div><div className="s2-faq-list">{faqs.map(([question, answer], index) => <article className={`s2-faq-item ${faqOpen === index ? 'is-open' : ''}`} key={question}><button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}><span>{question}</span><ChevronDown size={19} /></button>{faqOpen === index && <p>{answer}</p>}</article>)}</div></div>
      </section>

      <section className="s2-final"><div className="s2-wrap s2-final-inner"><div className="s2-final-ornament"><Sun size={26} /></div><div className="s2-eyebrow s2-eyebrow-light">YOUR NEXT STEP CAN BE A SMALL ONE</div><h2>Let’s see what your<br />roof can <em>do.</em></h2><p>Explore a solar plan at your own pace. No phone call required to get started.</p><button className="s2-button s2-button-lime" onClick={() => startEstimate()} type="button">Start my roof check <ArrowRight size={17} /></button></div></section>
    </main>
  );
}
