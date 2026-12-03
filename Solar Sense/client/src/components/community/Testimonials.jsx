import React from 'react';
import { MessageSquareQuote, ShieldCheck } from 'lucide-react';

export default function Testimonials({ compact = false }) {
  return (
    <section className={`s2-testimonials ${compact ? 'is-compact' : ''}`} aria-labelledby="s2-testimonials-title">
      <div className="s2-testimonials-heading">
        <span className="s2-page-eyebrow">CUSTOMER VOICES</span>
        <h2 id="s2-testimonials-title">Trust should be <em>earned.</em></h2>
        <p>We’ll share customer feedback here only after it has been verified and approved for publication.</p>
      </div>
      <div className="s2-testimonial-empty"><span><MessageSquareQuote size={22} /></span><div><b>No published reviews yet</b><p>SolarSense is building its verified customer story library. There are no sample quotes or invented ratings on this page.</p></div><ShieldCheck size={19} className="s2-testimonial-check" /></div>
    </section>
  );
}
