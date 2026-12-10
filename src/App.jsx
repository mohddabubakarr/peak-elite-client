import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Home,
  Hotel,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { company } from './content.js';
import { translations } from './i18n.js';
import Checklist from './Checklist.jsx';

const serviceIcons = [Sparkles, Wrench, Hotel, CalendarCheck, Shirt, Briefcase];
const serviceImgs = [
  'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  '/assets/uniform.jpeg',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
  '/assets/closet-optimization.jpg',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
];
const strengthIcons = [Building2, ShieldCheck, Handshake];
const marketIcons = [Building2, Hotel, CalendarCheck, Home, ShoppingBag, Briefcase];
const marketImgs = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
];
const qualityExtraIcons = [CheckCircle2, ClipboardList, Phone];

function tierPrice(tier, t) {
  if (tier.price) return tier.price;
  if (tier.amount) return `${t.pricing.from} ${tier.amount}`;
  return t.pricing.afterInspection;
}

function ContactForm({ services, company, t }) {
  const [form, setForm] = useState({ name: '', property: '', service: '', date: '', time: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const today = new Date().toISOString().split('T')[0];

  const sendToWhatsApp = () => {
    const { name, property, service, date, time, message } = form;
    const text = [
      t.contact.waGreeting,
      ``,
      `*${t.contact.waName}:* ${name || '—'}`,
      `*${t.contact.waProperty}:* ${property || '—'}`,
      `*${t.contact.waService}:* ${service || '—'}`,
      `*${t.contact.waDate}:* ${date || '—'}`,
      `*${t.contact.waTime}:* ${time || '—'}`,
      `*${t.contact.waMessage}:* ${message || '—'}`,
    ].join('\n');
    window.open(`https://wa.me/${company.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const sendEmail = async () => {
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${company.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: t.contact.emailSubject,
          [t.contact.waName]: form.name || '—',
          [t.contact.waProperty]: form.property || '—',
          [t.contact.waService]: form.service || '—',
          [t.contact.waDate]: form.date || '—',
          [t.contact.waTime]: form.time || '—',
          [t.contact.waMessage]: form.message || '—',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setForm({ name: '', property: '', service: '', date: '', time: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact-sect" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <p className="sect-label">{t.contact.label}</p>
          <h2 className="contact-h">{t.contact.heading[0]}<br />{t.contact.heading[1]}</h2>
          <p>{t.contact.p}</p>
          <nav className="cinfo" aria-label="Contact details">
            <a href={`tel:${company.phone.replaceAll(' ','')}`}><Phone size={14}/><Ltr>{company.phone}</Ltr></a>
            <a href={`mailto:${company.email}`}><Mail size={14}/><Ltr>{company.email}</Ltr></a>
            <span><MessageCircle size={14}/><Ltr>{company.whatsapp}</Ltr></span>
            <span><MapPin size={14}/>{company.location}</span>
          </nav>
        </div>
        <div className="cform">
          <div className="cform-header">
            <h3>{t.contact.formTitle}</h3>
            <p>{t.contact.formSub}</p>
          </div>
          <div className="cform-body">
            <div className="cform-2">
              <div className="cfield">
                <label htmlFor="cf-name">{t.contact.nameLabel}</label>
                <input id="cf-name" type="text" placeholder={t.contact.namePlaceholder} value={form.name} onChange={set('name')} />
              </div>
              <div className="cfield">
                <label htmlFor="cf-property">{t.contact.propertyLabel}</label>
                <input id="cf-property" type="text" placeholder={t.contact.propertyPlaceholder} value={form.property} onChange={set('property')} />
              </div>
            </div>
            <div className="cfield">
              <label htmlFor="cf-service">{t.contact.serviceLabel}</label>
              <select id="cf-service" value={form.service} onChange={set('service')}>
                <option value="" disabled>{t.contact.serviceSelect}</option>
                {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div className="cform-2">
              <div className="cfield">
                <label>{t.contact.dateLabel}</label>
                <input type="date" min={today} value={form.date} onChange={set('date')} />
              </div>
              <div className="cfield">
                <label>{t.contact.timeLabel}</label>
                <input type="time" value={form.time} onChange={set('time')} />
              </div>
            </div>
            <div className="cfield">
              <label htmlFor="cf-message">{t.contact.messageLabel}</label>
              <textarea id="cf-message" rows={4} placeholder={t.contact.messagePlaceholder} value={form.message} onChange={set('message')} />
            </div>
            <div className="cform-actions">
              <button type="button" className="cform-btn" onClick={sendToWhatsApp}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {t.contact.sendWhatsApp}
              </button>
              <button type="button" className="cform-btn cform-btn-alt" onClick={sendEmail} disabled={status === 'sending'}>
                <Mail size={18} />
                {status === 'sending' ? t.contact.sending : t.contact.sendEmail}
              </button>
            </div>
            {status === 'sent' && (
              <p className="cform-status cform-status-ok">
                {t.contact.sentMsg.split('{email}')[0]}<Ltr>{company.email}</Ltr>{t.contact.sentMsg.split('{email}')[1]}
              </p>
            )}
            {status === 'error' && (
              <p className="cform-status cform-status-err">
                {t.contact.errorMsg.split('{email}')[0]}<Ltr>{company.email}</Ltr>{t.contact.errorMsg.split('{email}')[1]}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const PeakLogo = () => (
  <img src="/assets/logo-icon.png" alt="Peak Elite logo icon" className="peak-logo-img" />
);

const Ltr = ({ children }) => <bdi dir="ltr">{children}</bdi>;

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('peak-lang') || 'en'; } catch { return 'en'; }
  });
  const t = translations[lang];
  const [onChecklist, setOnChecklist] = useState(() => window.location.hash === '#checklist');
  const routeMounted = useRef(false);

  useEffect(() => {
    const onHash = () => setOnChecklist(window.location.hash === '#checklist');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!routeMounted.current) { routeMounted.current = true; return; }
    window.scrollTo(0, 0);
  }, [onChecklist]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try { localStorage.setItem('peak-lang', lang); } catch { /* ignore */ }
  }, [lang, t.dir]);

  const toggleLang = () => setLang(l => (l === 'en' ? 'ar' : 'en'));

  const services = t.services.list.map((s, i) => ({ ...s, icon: serviceIcons[i], img: serviceImgs[i] }));
  const strengths = t.quality.strengths.map((s, i) => ({ ...s, icon: strengthIcons[i] }));
  const markets = t.markets.list.map((label, i) => ({ label, icon: marketIcons[i], img: marketImgs[i] }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.10, rootMargin: '0px 0px -30px 0px' }
    );
    const observe = () =>
      document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => observer.observe(el));
    observe();
    // re-observe after any lazy content loads
    const tt = setTimeout(observe, 400);
    return () => { observer.disconnect(); clearTimeout(tt); };
  }, [lang, onChecklist]);

  if (onChecklist) {
    return <Checklist t={t} lang={lang} toggleLang={toggleLang} company={company} />;
  }

  return (
    <>
      {/* ── TOP BAR ── */}
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="topbar-contacts">
            <a href={`tel:${company.phone.replaceAll(' ', '')}`}>
              <Phone size={12} /><Ltr>{company.phone}</Ltr>
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={12} /><Ltr>{company.email}</Ltr>
            </a>
          </div>
          <div className="topbar-right">
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="topbar-ig" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="ig-username"><Ltr>@peakelitebh</Ltr></span>
            </a>
            <span className="topbar-location"><MapPin size={12} />{company.location}</span>
          </div>
        </div>
      </div>

      {/* ── HEADER ── */}
      <header className={`hdr${scrolled ? ' hdr--scrolled' : ''}`} id="top">
        <div className="wrap hdr-inner">
          <a className="hdr-logo" href="#top" aria-label="Peak Elite home">
            <PeakLogo />
            <div className="hdr-wordmark">
              <strong>PEAK ELITE</strong>
              <span>W.L.L · Bahrain</span>
            </div>
          </a>
          <nav className="hdr-nav" aria-label="Primary">
            <a href="#top">{t.nav.home}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#checklist">{t.nav.estimate}</a>
            <a href="#quality">{t.nav.quality}</a>
            <a href="#faq">{t.nav.faq}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="hdr-actions">
            <button type="button" className="lang-toggle" onClick={toggleLang} aria-label="Switch language">
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a className="hdr-cta" href="#contact">
              <Phone size={13} /> {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main>

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="wrap hero-content">
            <p className="hero-eyelet">{t.hero.eyelet}</p>
            <h1 className="hero-h">
              {t.hero.lines.map((line, i) => (
                <span key={i}><em>{t.hero.brand}</em> {line}</span>
              ))}
            </h1>
            <p className="hero-sub">{t.hero.sub}</p>
            <div className="hero-actions">
              <a className="btn-teal" href="#contact">
                {t.hero.ctaPrimary} <ArrowRight size={16} />
              </a>
              <a className="btn-outline-white" href="#services">{t.hero.ctaSecondary}</a>
              <a className="btn-outline-white" href="#checklist">{t.checklist.cta}</a>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="about-sect" id="about">
          <div className="wrap about-grid">
            <div className="about-photos reveal">
              <div className="photo-a">
                <img src="/assets/peak-elite-hero.jpg" alt="Peak Elite professional team" loading="lazy" decoding="async" />
              </div>
              <div className="photo-b" style={{ backgroundImage: 'url(/assets/uniform-single.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center 30%' }} />
              <div className="photo-c" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div className="about-badge">
                <strong>{t.about.badgeValue}</strong>
                <span>{t.about.badgeLabel}</span>
              </div>
            </div>
            <div className="about-copy reveal">
              <p className="sect-label">{t.about.label}</p>
              <h2 className="about-h">{t.about.heading[0]}<br />{t.about.heading[1]}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <a className="btn-navy" href="#contact">{t.about.cta}</a>
            </div>
          </div>
        </section>

        {/* ── STATS BAND ── */}
        <div className="stats-band reveal-stagger">
          {t.stats.map(({ value, label }) => (
            <div key={label} className="sband-item">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* ── TRANSFORMATION ── */}
        <section className="transform-sect" id="transformation">
          <div className="wrap transform-grid">
            <div className="transform-copy reveal">
              <p className="sect-label">{t.transform.label}</p>
              <h2 className="transform-h">{t.transform.heading[0]}<br />{t.transform.heading[1]}<em>{t.transform.heading[2]}</em></h2>
              <p>{t.transform.p}</p>
              <ul className="transform-list">
                {t.transform.list.map(pt => (
                  <li key={pt}><CheckCircle2 size={15} /><span>{pt}</span></li>
                ))}
              </ul>
              <a className="btn-teal" href="#contact">{t.transform.cta} <ArrowRight size={15} /></a>
            </div>
            <div className="ba-wrap reveal">
              <div className="ba-panel">
                <div className="ba-img ba-img-before" />
                <span className="ba-tag ba-tag-before">{t.transform.before}</span>
              </div>
              <div className="ba-panel">
                <div className="ba-img ba-img-after" />
                <span className="ba-tag ba-tag-after">{t.transform.after}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section className="services-sect" id="services">
          <div className="wrap">
            <div className="sect-head-center reveal">
              <h2>{t.services.heading}</h2>
              <p>{t.services.p}</p>
            </div>
            <div className="svc-grid reveal-stagger">
              {services.map(({ title, body, icon: Icon, img }) => (
                <div
                  className="svc-card"
                  key={title}
                  role="img"
                  aria-label={title}
                  style={img ? { backgroundImage: `url(${img})` } : {}}
                >
                  <div className="svc-card-inner">
                    <div className="svc-icon-wrap">
                      <Icon size={26} />
                    </div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                    <a className="svc-link" href="#contact">
                      {t.services.enquire} <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ESTIMATE BANNER ── */}
        <section className="est-banner">
          <div className="wrap est-banner-inner">
            <div>
              <h2>{t.checklist.bannerTitle}</h2>
              <p>{t.checklist.bannerText}</p>
            </div>
            <a className="btn-teal" href="#checklist">{t.checklist.cta} <ArrowRight size={15} /></a>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section className="pricing-sect" id="pricing">
          <div className="wrap">
            <div className="sect-head-center reveal">
              <p className="sect-label">{t.pricing.label}</p>
              <h2>{t.pricing.heading}</h2>
              <p>{t.pricing.p}</p>
            </div>
            <div className="pricing-grid reveal-stagger">
              {t.pricing.groups.map(({ title, note, tiers }) => (
                <article className="pricing-card" key={title}>
                  <h3>{title}</h3>
                  <ul className="pricing-tiers">
                    {tiers.map((tier) => (
                      <li key={tier.label}>
                        <span>{tier.label}</span>
                        <strong>{tierPrice(tier, t)}</strong>
                      </li>
                    ))}
                  </ul>
                  {note && <p className="pricing-note">{note}</p>}
                </article>
              ))}
            </div>
            <p className="pricing-disclaimer">{t.pricing.transportNote}</p>
            <p className="pricing-disclaimer">{t.pricing.disclaimer}</p>
            <div className="pricing-cta">
              <a className="btn-teal" href="#contact">{t.pricing.cta} <ArrowRight size={15} /></a>
              <a className="btn-navy" href="#checklist">{t.checklist.cta} <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        {/* ── QUALITY / WHY US ── */}
        <section className="quality-sect" id="quality">
          <div className="wrap quality-grid">
            <div className="quality-copy reveal">
              <p className="sect-label-lt">{t.quality.label}</p>
              <h2 className="quality-h">
                {t.quality.heading[0]}<br />{t.quality.heading[1]}<br />{t.quality.heading[2]}
              </h2>
              <p>{t.quality.p}</p>
              <a className="btn-teal" href="#contact">
                {t.quality.cta} <ArrowRight size={15} />
              </a>
            </div>
            <div className="quality-cards reveal-stagger">
              {strengths.map(({ title, body, icon: Icon }) => (
                <article className="quality-card" key={title}>
                  <div className="quality-ico"><Icon size={20} /></div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
              {t.quality.extra.map((item, i) => {
                const Icon = qualityExtraIcons[i];
                return (
                  <article className="quality-card" key={item.title}>
                    <div className="quality-ico"><Icon size={20} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WHO WE SERVE ── */}
        <section className="markets-sect" id="markets">
          <div className="wrap">
            <div className="sect-head-center">
              <p className="sect-label-dk">{t.markets.label}</p>
              <h2>{t.markets.heading}</h2>
              <p>{t.markets.p}</p>
            </div>
            <div className="markets-grid reveal-stagger">
              {markets.map(({ label, icon: Icon, img }) => (
                <div className="market-card" key={label} role="img" aria-label={label} style={{ backgroundImage: `url(${img})` }}>
                  <div className="market-card-overlay" />
                  <div className="market-card-inner">
                    <div className="market-ico"><Icon size={22} /></div>
                    <span>{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="process-sect" id="approach">
          <div className="wrap">
            <div className="process-head">
              <p className="sect-label-lt">{t.process.label}</p>
              <h2>{t.process.heading[0]}<br />{t.process.heading[1]}</h2>
              <p>{t.process.p}</p>
            </div>
            <div className="steps-row reveal-stagger">
              {t.process.steps.map(({ title, desc }, i, arr) => {
                const n = String(i + 1).padStart(2, '0');
                return (
                  <div className="step" key={n} data-step={n}>
                    <span className="step-n">{n}</span>
                    <h3>{title}</h3>
                    <p className="step-desc">{desc}</p>
                    {i < arr.length - 1 && <span className="step-arrow"><ArrowRight size={16} /></span>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="faq-sect" id="faq">
          <div className="wrap">
            <div className="sect-head-center reveal">
              <p className="sect-label-dk">{t.faq.label}</p>
              <h2>{t.faq.heading[0]}<br />{t.faq.heading[1]}</h2>
              <p>{t.faq.p}</p>
            </div>
            <div className="faq-list reveal-stagger">
              {t.faq.list.map(({ q, a }) => (
                <details className="faq-item" key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── TERMS & CONDITIONS ── */}
        <section className="terms-sect" id="terms">
          <div className="wrap">
            <div className="sect-head-center reveal">
              <p className="sect-label-dk">{t.terms.label}</p>
              <h2>{t.terms.heading[0]}<br />{t.terms.heading[1]}</h2>
              <p>{t.terms.crLabel} <Ltr>{t.terms.crNo}</Ltr></p>
            </div>
            <div className="terms-intro reveal">
              {t.terms.intro.map((para) => <p key={para}>{para}</p>)}
            </div>
            <div className="faq-list reveal-stagger">
              {t.terms.sections.map((s, i) => (
                <details className="faq-item terms-item" key={s.title}>
                  <summary>
                    <span className="terms-sum">
                      <span className="terms-n">{i + 1}</span>
                      <span>{s.title}</span>
                    </span>
                  </summary>
                  {s.lead && <p className="terms-lead">{s.lead}</p>}
                  {s.items && (
                    <ol className="terms-list">
                      {s.items.map((item, j) => (
                        <li key={j}><span className="terms-item-n">{j + 1}</span><span>{item}</span></li>
                      ))}
                    </ol>
                  )}
                  {s.bullets && (
                    <ul className="terms-list terms-bullets">
                      {s.bullets.map((b) => <li key={b}><span>{b}</span></li>)}
                    </ul>
                  )}
                  {s.note && <p className="terms-note"><strong>{s.noteLabel}</strong> {s.note}</p>}
                </details>
              ))}
            </div>
            <p className="terms-closing">{t.terms.closing}</p>
            <p className="terms-signoff">{t.terms.signoff}</p>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <ContactForm services={services} company={company} t={t} />

        {/* ── LOCATION ── */}
        <section className="location-sect" id="location">
          <div className="wrap location-head reveal">
            <p className="sect-label-dk">{t.location.label}</p>
            <h2>{t.location.heading}</h2>
          </div>
          <div className="location-map reveal">
            <a href="https://www.google.com/maps?q=26.215328,50.594311" target="_blank" rel="noopener noreferrer" className="location-map-link">
              <img src="/assets/googlemaps.jpg" alt="Peak Elite office location in Bahrain" loading="lazy" decoding="async" />
              <div className="location-map-overlay">
                <MapPin size={20} /> {t.location.mapLink}
              </div>
            </a>
          </div>
          <div className="location-bar">
            <div className="location-bar-inner wrap">
              <div className="lbar-item">
                <span className="lbar-label">{t.location.addressLabel}</span>
                <span className="lbar-val">{t.location.addressValue[0]}<br />{t.location.addressValue[1]}</span>
              </div>
              <div className="lbar-item">
                <span className="lbar-label">{t.location.phoneLabel}</span>
                <span className="lbar-val"><Ltr>{company.phone}</Ltr></span>
              </div>
              <div className="lbar-item">
                <span className="lbar-label">{t.location.emailLabel}</span>
                <span className="lbar-val"><Ltr>{company.email}</Ltr></span>
              </div>
              <div className="lbar-item">
                <span className="lbar-label">{t.location.hoursLabel}</span>
                <span className="lbar-val">{t.location.hoursValue}</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── WHATSAPP FLOATING ── */}
      <a
        className="wa-btn"
        href={`https://wa.me/${company.whatsapp.replace(/\D/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="wrap footer-body">
          <div className="footer-brand">
            <PeakLogo />
            <div>
              <strong>PEAK ELITE W.L.L</strong>
              <span>{t.footer.tagline}</span>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#top">{t.nav.home}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#quality">{t.nav.quality}</a>
            <a href="#faq">{t.nav.faq}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a href="#terms">{t.footer.terms}</a>
            <a href="#checklist">{t.checklist.label}</a>
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="footer-ig" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </nav>
        </div>
        <div className="footer-base">
          <div className="wrap footer-base-row">
            <span>© {new Date().getFullYear()} PEAK ELITE W.L.L. {t.footer.rights} · <a href="https://www.webiqq.com" target="_blank" rel="noopener noreferrer" className="footer-credit">{t.footer.builtBy}</a></span>
            <span>{company.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
