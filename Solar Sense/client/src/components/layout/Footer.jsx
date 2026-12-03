import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Sun } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import NewsletterSignup from '../community/NewsletterSignup';

export default function Footer({ onNavigate }) {
  const { t } = useLanguage();
  const go = (page) => onNavigate?.(page);

  return (
    <footer className="s2-footer">
      <div className="s2-page-wrap">
        <div className="s2-footer-top"><div className="s2-footer-brand"><button type="button" className="s2-footer-logo" onClick={() => go('home')} aria-label="SolarSense home"><span><Sun size={20} /></span><b>Solar<span>Sense</span></b></button><p>{t('footerDesc')}</p><div className="s2-footer-tags"><span><Leaf size={14} /> {t('cleanEnergyTag')}</span><span><ShieldCheck size={14} /> {t('freeSelfService')}</span></div></div><NewsletterSignup /></div>
        <div className="s2-footer-columns">
          <div><h3>Explore</h3><button type="button" onClick={() => go('about')}>About SolarSense</button><button type="button" onClick={() => go('studies')}>Planning examples</button><button type="button" onClick={() => go('brands')}>{t('topBrands')}</button><button type="button" onClick={() => go('estimate')}>Solar estimate</button></div>
          <div><h3>Planning tools</h3><button type="button" onClick={() => go('estimate')}>Map a roof</button><button type="button" onClick={() => go('estimate')}>Size a system</button><button type="button" onClick={() => go('estimate')}>Compare panel options</button><button type="button" onClick={() => go('report')}>View a saved report</button></div>
          <div><h3>Get in touch</h3><p>Have a question about your property or solar planning?</p><button className="s2-footer-contact" type="button" onClick={() => go('contact')}>Use the contact form <ArrowRight size={15} /></button><small>No public email or social links have been configured yet.</small></div>
        </div>
        <div className="s2-footer-assumptions"><div><span className="s2-page-eyebrow">PLANNING ASSUMPTIONS</span><p>1,650 kWh/kW/year irradiance · 80% performance ratio · ₹45k–₹65k/kW indicative turnkey range</p></div><span>Confirm all figures with a qualified installer and current official guidance.</span></div>
        <div className="s2-footer-bottom"><p>© {new Date().getFullYear()} SolarSense. {t('disclaimer')}</p><div><button type="button" onClick={() => go('about')}>About</button><button type="button" onClick={() => go('contact')}>Contact</button><span>Planning estimates are not installation quotes.</span></div></div>
        <p className="s2-footer-credit">Designed and developed by <a href="https://labs.theangaarbatch.in/" target="_blank" rel="noreferrer">The Angaar Labs</a></p>
      </div>
    </footer>
  );
}
