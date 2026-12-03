import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { communityAPI } from '../../services/api';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const submit = async (event) => {
    event.preventDefault();
    if (status.type === 'loading') return;
    setStatus({ type: 'loading', message: '' });
    try {
      const result = await communityAPI.subscribe(email.trim());
      setEmail('');
      setStatus({ type: 'success', message: result.storage === 'temporary' ? 'Saved to this server session only; it clears on restart. Newsletter email delivery is not configured yet.' : 'Your email is saved to the newsletter list. Newsletter email delivery is not configured yet.' });
    } catch (error) {
      const message = error.response?.data?.error?.message || (error.response?.status === 409 ? 'This email is already subscribed.' : 'We couldn’t save your subscription. Please try again.');
      setStatus({ type: 'error', message });
    }
  };

  return (
    <div className="s2-newsletter">
      <h3>Good solar notes, occasionally.</h3>
      <p>Join the list for practical planning tips and product updates when email delivery is available.</p>
      <form onSubmit={submit}>
        <label className="s2-sr-only" htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={(event) => { setEmail(event.target.value); if (status.type !== 'idle') setStatus({ type: 'idle', message: '' }); }} required maxLength={254} aria-describedby="newsletter-status" />
        <button type="submit" disabled={status.type === 'loading'} aria-label="Subscribe to the SolarSense newsletter">{status.type === 'loading' ? <LoaderCircle size={17} className="s2-spin" /> : status.type === 'success' ? <CheckCircle2 size={17} /> : <ArrowRight size={17} />}</button>
      </form>
      <div id="newsletter-status" className={`s2-form-status ${status.type}`} role="status" aria-live="polite">{status.message || 'Your email is used only for the SolarSense newsletter list.'}</div>
    </div>
  );
}
