import { useState } from 'react';
import Gateway from '../components/Gateway.jsx';
import Widen from '../components/Widen.jsx';
import { IntroSplit } from '../components/Blocks.jsx';
import { contact } from '../content/pages.js';
import { site } from '../content/site.js';

const FIELDS = [
  { name: 'name', label: 'Your name', required: true, type: 'text', auto: 'name' },
  { name: 'email', label: 'Your email address', required: true, type: 'email', auto: 'email' },
  { name: 'phone', label: 'Your phone', type: 'tel', auto: 'tel' },
];

export default function Contact() {
  const [state, setState] = useState({ status: 'idle', errors: {} });

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    // Instant check first; the server still validates the same rules.
    const local = {};
    if (!String(body.name || '').trim()) local.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email || '').trim())) local.email = 'Please enter a valid email address.';
    if (Object.keys(local).length) {
      setState({ status: 'error', errors: local });
      form.querySelector(`[name="${Object.keys(local)[0]}"]`)?.focus();
      return;
    }
    setState({ status: 'sending', errors: {} });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { e.target.reset(); setState({ status: 'sent', errors: {} }); }
      else setState({ status: 'error', errors: data.errors || {} });
    } catch {
      setState({ status: 'error', errors: { form: `Could not send. Email us at ${site.email}.` } });
    }
  }

  const err = state.errors;
  return (
    <>
      <section className="sec page-top">
        <Widen src={contact.heroImg} alt="Kaanan villas behind their planted frontage" className="widen--hero" />
        <IntroSplit label={contact.label} title={contact.title} aside={contact.aside} />
      </section>

      <section className="contact">
        <div className="contact__media">
          <img src={contact.darkImg} alt="" loading="lazy" />
        </div>
        <div className="contact__grid">
          <div className="contact__info">
            <h2>{contact.city}</h2>
            <div className="contact__cols">
              <div><h3>{contact.country}</h3><p>{site.address}</p></div>
              <div>
                <h3>Get in touch</h3>
                <p><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>
                <p><a className="u" href={`mailto:${site.email}`}>{site.email}</a></p>
              </div>
            </div>
          </div>
          <form className="form" onSubmit={submit} noValidate>
            <p className="form__card">{contact.card}</p>
            {FIELDS.map((f) => (
              <label key={f.name} className="field">
                <span className="sr-only">{f.label}{f.required ? ' (required)' : ''}</span>
                <input name={f.name} type={f.type} autoComplete={f.auto} placeholder={`${f.label}${f.required ? ' *' : ''}`}
                  required={f.required} aria-invalid={!!err[f.name]} aria-describedby={err[f.name] ? `${f.name}-err` : undefined} />
                {err[f.name] && <em id={`${f.name}-err`}>{err[f.name]}</em>}
              </label>
            ))}
            <label className="field">
              <span className="sr-only">Your message</span>
              <textarea name="message" rows="3" placeholder="Your message" aria-invalid={!!err.message} />
              {err.message && <em>{err.message}</em>}
            </label>
            <button className="btn btn--send" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? 'Sending…' : 'Send inquiry'}
            </button>
            <p className="form__status" role="status">
              {state.status === 'sent' && 'Thank you. An architect will call you within a day.'}
              {err.form}
            </p>
          </form>
        </div>
      </section>
      <Gateway />
    </>
  );
}
