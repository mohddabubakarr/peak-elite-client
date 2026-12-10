import { useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { checklistGroups } from './checklistData.js';

const Ltr = ({ children }) => <bdi dir="ltr">{children}</bdi>;
const fmt = (n) => n.toFixed(3);

function Stepper({ value, min, onChange, label }) {
  return (
    <div className="ck-step" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="−">
        <Minus size={14} />
      </button>
      <span><Ltr>{value}</Ltr></span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= 99} aria-label="+">
        <Plus size={14} />
      </button>
    </div>
  );
}

export default function Checklist({ t, lang, toggleLang, company }) {
  const c = t.checklist;
  const [sel, setSel] = useState({});
  const [cleaners, setCleaners] = useState(1);
  const [form, setForm] = useState({ name: '', phone: '', location: '', date: '', notes: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const today = new Date().toISOString().split('T')[0];

  const money = (n) => <span className="ck-money"><Ltr>{fmt(n)}</Ltr> {c.currency}</span>;

  const toggle = (item) => setSel((s) => {
    const next = { ...s };
    if (next[item.id]) delete next[item.id];
    else next[item.id] = item.minHours || 1;
    return next;
  });
  const setQty = (item, q) => setSel((s) => ({ ...s, [item.id]: Math.min(99, Math.max(item.minHours || 1, q)) }));

  const lines = checklistGroups
    .flatMap((g) => g.items)
    .filter((item) => sel[item.id])
    .map((item) => {
      const qty = sel[item.id];
      const amount = item.hourly ? item.price * qty * cleaners : item.price * qty;
      const detail = item.hourly
        ? `${qty} ${c.hrs} × ${cleaners} ${c.cleanersWord}`
        : `× ${qty}${item.unit ? ` (${c.units[item.unit]})` : ''}`;
      return { id: item.id, name: c.items[item.id], detail, amount };
    });
  const total = lines.reduce((sum, l) => sum + l.amount, 0);

  const sendToWhatsApp = () => {
    const text = [
      c.waGreeting,
      c.waIntro,
      ``,
      ...lines.map((l) => `• ${l.name} ${l.detail} — ${fmt(l.amount)} ${c.currency}`),
      ``,
      `*${c.waTotal}:* ${fmt(total)} ${c.currency}`,
      `_${c.waNote}_`,
      ``,
      `*${c.waName}:* ${form.name || '—'}`,
      `*${c.waPhone}:* ${form.phone || '—'}`,
      `*${c.waLocation}:* ${form.location || '—'}`,
      `*${c.waDate}:* ${form.date || '—'}`,
      `*${c.waNotes}:* ${form.notes || '—'}`,
    ].join('\n');
    window.open(`https://wa.me/${company.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const scrollToSummary = () => document.getElementById('ck-summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="ck-page">
      <header className="ck-hdr">
        <div className="wrap ck-hdr-inner">
          <a className="ck-logo" href="#top" aria-label="Peak Elite home">
            <img src="/assets/logo-icon.png" alt="Peak Elite logo icon" className="peak-logo-img" />
            <span><strong>PEAK ELITE</strong><small>W.L.L · Bahrain</small></span>
          </a>
          <div className="ck-hdr-actions">
            <button type="button" className="lang-toggle" onClick={toggleLang} aria-label="Switch language">
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a className="ck-back" href="#top"><ArrowLeft size={14} />{c.back}</a>
          </div>
        </div>
      </header>

      <section className="ck-hero">
        <div className="wrap">
          <p className="sect-label-lt">{c.label}</p>
          <h1>{c.heading[0]}<br />{c.heading[1]}</h1>
          <p>{c.sub}</p>
        </div>
      </section>

      <div className="wrap ck-grid">
        <div className="ck-list">
          {checklistGroups.map((group) => (
            <section className="ck-group" key={group.id}>
              <h2>{c.groups[group.id]}</h2>
              {group.items.map((item) => {
                const on = Boolean(sel[item.id]);
                const meta = item.hourly
                  ? c.hourlyMeta
                  : [item.unit && c.units[item.unit], item.starting && c.startingRate].filter(Boolean).join(' · ');
                return (
                  <div className={`ck-item${on ? ' is-on' : ''}`} key={item.id}>
                    <label className="ck-check">
                      <input type="checkbox" checked={on} onChange={() => toggle(item)} />
                      <span className="ck-box"><Check size={14} /></span>
                      <span className="ck-name">
                        {c.items[item.id]}
                        {meta && <small>{meta}</small>}
                      </span>
                    </label>
                    <div className="ck-price">{money(item.price)}</div>
                    {on && (
                      <div className="ck-qty">
                        <span>{item.hourly ? c.hours : '×'}</span>
                        <Stepper value={sel[item.id]} min={item.minHours || 1} onChange={(q) => setQty(item, q)} label={c.items[item.id]} />
                        {item.hourly && (
                          <>
                            <span>{c.cleaners}</span>
                            <Stepper value={cleaners} min={1} onChange={(q) => setCleaners(Math.min(20, Math.max(1, q)))} label={c.cleaners} />
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          ))}
        </div>

        <aside className="ck-summary" id="ck-summary">
          <h2>{c.yourSelection}</h2>
          {lines.length === 0 ? (
            <p className="ck-empty">{c.empty}</p>
          ) : (
            <ul className="ck-lines">
              {lines.map((l) => (
                <li key={l.id}>
                  <span>{l.name}<small>{l.detail}</small></span>
                  <strong>{money(l.amount)}</strong>
                </li>
              ))}
            </ul>
          )}
          <div className="ck-total">
            <span>{c.totalLabel}</span>
            <strong>{money(total)}</strong>
          </div>
          <p className="ck-disclaimer">{c.disclaimer}</p>

          <h3>{c.detailsTitle}</h3>
          <div className="ck-fields">
            <div className="cfield">
              <label htmlFor="ck-name">{c.nameLabel}</label>
              <input id="ck-name" type="text" value={form.name} onChange={set('name')} />
            </div>
            <div className="cfield">
              <label htmlFor="ck-phone">{c.phoneLabel}</label>
              <input id="ck-phone" type="tel" value={form.phone} onChange={set('phone')} />
            </div>
            <div className="cfield">
              <label htmlFor="ck-location">{c.locationLabel}</label>
              <input id="ck-location" type="text" value={form.location} onChange={set('location')} />
            </div>
            <div className="cfield">
              <label htmlFor="ck-date">{c.dateLabel}</label>
              <input id="ck-date" type="date" min={today} value={form.date} onChange={set('date')} />
            </div>
            <div className="cfield">
              <label htmlFor="ck-notes">{c.notesLabel}</label>
              <textarea id="ck-notes" rows={3} value={form.notes} onChange={set('notes')} />
            </div>
          </div>
          <button type="button" className="cform-btn ck-send" onClick={sendToWhatsApp} disabled={lines.length === 0}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {c.send}
          </button>
        </aside>
      </div>

      <div className="ck-bar">
        <div><small>{c.totalLabel}</small><strong>{money(total)}</strong></div>
        <button type="button" onClick={scrollToSummary}>{c.review}</button>
      </div>
    </div>
  );
}
