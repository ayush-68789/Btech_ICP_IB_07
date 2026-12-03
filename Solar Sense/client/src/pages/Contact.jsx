import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, CircleHelp, LoaderCircle, MapPin, ShieldCheck } from 'lucide-react';
import { communityAPI } from '../services/api';

const initialForm = { fullName: '', email: '', propertyType: '', city: '', monthlyBill: '', message: '', contactConsent: false };

function validate(form) {
  const errors = {};
  if (form.fullName.trim().length < 2) errors.fullName = 'Enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (!form.propertyType) errors.propertyType = 'Choose the type of property.';
  if (form.city.trim().length < 2) errors.city = 'Enter your city or town.';
  if (form.monthlyBill && (!Number.isFinite(Number(form.monthlyBill)) || Number(form.monthlyBill) < 0)) errors.monthlyBill = 'Enter a valid monthly bill amount.';
  if (form.message.trim().length < 10) errors.message = 'Add a little more detail (at least 10 characters).';
  if (!form.contactConsent) errors.contactConsent = 'Please confirm that we may contact you about this enquiry.';
  return errors;
}

export default function Contact({ onStartEstimate }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const submissionId = useRef('');

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status.type === 'loading') return;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    if (!submissionId.current) submissionId.current = globalThis.crypto?.randomUUID?.() || `ss-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setStatus({ type: 'loading', message: '' });
    const payload = {
      submissionId: submissionId.current,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      propertyType: form.propertyType,
      city: form.city.trim(),
      ...(form.monthlyBill ? { monthlyBill: Number(form.monthlyBill) } : {}),
      message: form.message.trim(),
      contactConsent: true,
    };

    try {
      const result = await communityAPI.submitEnquiry(payload);
      setForm(initialForm);
      setErrors({});
      submissionId.current = '';
      setStatus({ type: 'success', message: result.storage === 'temporary' ? 'Your enquiry is saved for this server session only and may be lost when it restarts. Email follow-up is not configured yet.' : 'Your enquiry has been saved. Email follow-up is not configured in this project yet.' });
    } catch (error) {
      const message = error.response?.data?.error?.message || 'We couldn’t submit your enquiry. Check your connection and try again.';
      setStatus({ type: 'error', message });
    }
  };

  const fieldProps = (name) => ({ id: name, name, value: form[name], onChange: update, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <main className="s2-page-shell s2-contact-page">
      <section className="s2-page-hero"><div className="s2-page-wrap s2-contact-hero-grid"><div><span className="s2-page-eyebrow"><MapPin size={14} /> TALK THROUGH YOUR SOLAR QUESTIONS</span><h1>Let’s make your<br />next step <em>clear.</em></h1><p>Tell us a little about your property and what you’re trying to understand. Share only what you’re comfortable sharing.</p><div className="s2-contact-reassurance"><span><ShieldCheck size={16} /> No obligation</span><span><CircleHelp size={16} /> Estimates are indicative</span></div></div><div className="s2-contact-aside"><span>BEFORE YOU SEND</span><h2>A useful conversation<br />starts with a few details.</h2><p>We’ll use your enquiry to understand your solar planning question. Don’t include passwords, payment details or sensitive personal information.</p><button type="button" className="s2-page-text-link" onClick={onStartEstimate}>Start with an estimate instead <ArrowRight size={16} /></button></div></div></section>
      <section className="s2-page-section s2-contact-section"><div className="s2-page-wrap s2-contact-grid"><div className="s2-contact-intro"><span className="s2-page-eyebrow">SOLARSENSE ENQUIRY</span><h2>Tell us about<br />your property.</h2><p>Required fields are marked. A monthly bill is optional and helps us understand the scale of your question.</p><div className="s2-contact-note"><ShieldCheck size={18} /><span>Your information is used to respond to this enquiry. It is not a quote or a site-survey booking.</span></div></div><form className="s2-contact-form" onSubmit={submit} noValidate>
        <div className="s2-form-grid"><div className="s2-form-field"><label htmlFor="fullName">Full name <i>*</i></label><input {...fieldProps('fullName')} autoComplete="name" maxLength={100} placeholder="Your name" />{errors.fullName && <small id="fullName-error">{errors.fullName}</small>}</div><div className="s2-form-field"><label htmlFor="email">Email address <i>*</i></label><input {...fieldProps('email')} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />{errors.email && <small id="email-error">{errors.email}</small>}</div><div className="s2-form-field"><label htmlFor="propertyType">Property type <i>*</i></label><select {...fieldProps('propertyType')}><option value="">Choose one</option><option value="home">Home or rooftop</option><option value="business">Business or institution</option><option value="housing-society">Housing society</option><option value="other">Other</option></select>{errors.propertyType && <small id="propertyType-error">{errors.propertyType}</small>}</div><div className="s2-form-field"><label htmlFor="city">City or town <i>*</i></label><input {...fieldProps('city')} autoComplete="address-level2" maxLength={100} placeholder="e.g. Pune" />{errors.city && <small id="city-error">{errors.city}</small>}</div><div className="s2-form-field s2-form-wide"><label htmlFor="monthlyBill">Average monthly electricity bill <span>Optional</span></label><div className="s2-form-currency"><span>₹</span><input {...fieldProps('monthlyBill')} type="number" min="0" max="10000000" step="100" placeholder="3000" /></div>{errors.monthlyBill && <small id="monthlyBill-error">{errors.monthlyBill}</small>}</div><div className="s2-form-field s2-form-wide"><label htmlFor="message">What would you like help with? <i>*</i></label><textarea {...fieldProps('message')} rows="5" maxLength={3000} placeholder="Tell us about your roof, electricity use or questions about solar…" />{errors.message && <small id="message-error">{errors.message}</small>}</div></div>
        <div className="s2-consent-field"><input id="contactConsent" name="contactConsent" type="checkbox" checked={form.contactConsent} onChange={update} aria-invalid={Boolean(errors.contactConsent)} aria-describedby={errors.contactConsent ? 'contactConsent-error' : undefined} /><label htmlFor="contactConsent">I agree that SolarSense may contact me about this enquiry. This does not subscribe me to the newsletter.</label>{errors.contactConsent && <small id="contactConsent-error">{errors.contactConsent}</small>}</div>
        <div className={`s2-contact-status ${status.type}`} role="status" aria-live="polite">{status.type === 'success' && <CheckCircle2 size={17} />}{status.type === 'loading' && <LoaderCircle size={17} className="s2-spin" />}{status.message}</div>
        <button type="submit" className="s2-page-button s2-submit-button" disabled={status.type === 'loading'}>{status.type === 'loading' ? 'Sending your enquiry…' : 'Send enquiry'} {status.type !== 'loading' && <ArrowRight size={17} />}</button>
        <p className="s2-form-disclaimer">Submitting this form allows SolarSense to use these details to respond to your enquiry.</p>
      </form></div></section>
    </main>
  );
}
