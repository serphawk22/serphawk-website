'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useCallback, useEffect, useRef, useState } from 'react';
import { business } from '../../lib/content';

export default function ContactForm({ topics, initialTopic, siteKey }) {
  const challenge = useRef(null);
  const widget = useRef(null);
  const [token, setToken] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const loadChallenge = useCallback(() => {
    if (!siteKey || !window.turnstile || widget.current !== null || !challenge.current) return;
    widget.current = window.turnstile.render(challenge.current, {
      sitekey: siteKey,
      action: 'contact',
      size: 'flexible',
      callback: setToken,
      'expired-callback': () => setToken(''),
      'error-callback': () => {
        setToken('');
        setMessage('Verification is unavailable. Please try again or contact us by email or phone.');
      },
    });
  }, [siteKey]);

  useEffect(() => {
    loadChallenge();
    return () => {
      if (widget.current !== null) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [loadChallenge]);

  async function send(event) {
    event.preventDefault();
    if (status === 'sending') return;
    if (!siteKey || !token) {
      setMessage(siteKey ? 'Complete the verification before submitting.' : 'The form is currently unavailable. Please contact us by email or phone.');
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(['name', 'email', 'topic', 'message', 'website'].map(field => [field, data.get(field)]).concat([['token', token]]))),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Your message could not be sent.');
      form.reset();
      setStatus('sent');
      setMessage('Your enquiry was sent to the SERP Hawk team.');
    } catch (error) {
      setStatus('idle');
      setMessage(error.message || 'Your message could not be sent. Please try again or contact us directly.');
    } finally {
      if (widget.current !== null) window.turnstile?.reset(widget.current);
      setToken('');
    }
  }

  return <form className="contact-form" onSubmit={send}>
    <h2>Send an enquiry</h2>
    <div className="field-row"><label>Full name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label></div>
    <label>What can we help with?<select name="topic" required defaultValue={initialTopic}><option value="" disabled>Select a topic</option>{topics.map(topic => <option key={topic}>{topic}</option>)}</select></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={3000} rows={6} /></label>
    <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <p className="small">Use an order or payment reference for billing questions. Keep passwords, OTPs, and payment card details private. See our <Link className="text-link" href="/privacy-policy">Privacy Policy</Link>.</p>
    {siteKey ? <><div ref={challenge} /><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={loadChallenge} onError={() => setMessage('Verification is unavailable. Please contact us by email or phone.')} /></> : <p className="small">Email <a href={`mailto:${business.email}`}>{business.email}</a> or call <a href={`tel:${business.tel}`}>{business.phone}</a> to send your enquiry while the form is unavailable.</p>}
    <button className="button button-primary" disabled={!siteKey || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
    <p className={status === 'sent' ? 'form-status form-success' : 'form-status'} role="status">{message}</p>
    <noscript><p>To get in touch, email <a href={`mailto:${business.email}`}>{business.email}</a> or call <a href={`tel:${business.tel}`}>{business.phone}</a>.</p></noscript>
  </form>;
}
