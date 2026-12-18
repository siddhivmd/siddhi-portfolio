import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, Lock, Mail, MapPin, Send } from 'lucide-react';
import { contact } from '../../data/content';
import { links, profile } from '../../data/site';
import { hasLink } from '../../lib/links';
import { trackEvent } from '../../lib/publicApi';
import { CONTACT_LIMITS, normalizeContact, validateContact } from '../../lib/contactRules';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { GithubIcon, LeetcodeIcon, LinkedinIcon, MediumIcon, XIcon } from '../ui/BrandIcons';

const empty = { name: '', email: '', message: '', website: '' };

const inputClass =
  'w-full rounded-xl border bg-bg px-4 py-3 text-base text-fg placeholder:text-subtle transition-colors focus:outline-none focus:ring-4';
const inputState = (hasError) =>
  hasError
    ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/15'
    : 'border-line focus:border-accent-ring focus:ring-accent-soft';

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-red-500 dark:text-red-400">
      {message}
    </p>
  );
}

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverError, setServerError] = useState('');

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validateContact(normalizeContact(values));
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      document.getElementById(Object.keys(fieldErrors)[0])?.focus();
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      setStatus('sent');
    } catch (err) {
      setServerError(
        err instanceof TypeError ? 'Could not reach the server. Check your connection and try again.' : err.message,
      );
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setStatus('idle');
  };

  if (status === 'sent') {
    return (
      <Card className="flex flex-col items-start p-6 sm:p-8" role="status">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage/15 text-sage">
          <CheckCircle2 size={22} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-3xl text-fg">Message received.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Thanks, {normalizeContact(values).name.split(' ')[0]}. I&apos;ll get back to you at{' '}
          <span className="text-fg">{normalizeContact(values).email}</span>.
        </p>
        <Button type="button" variant="secondary" className="mt-6" onClick={reset}>
          Send another message
        </Button>
      </Card>
    );
  }

  const sending = status === 'sending';
  const { name: nameRule, message: msgRule } = CONTACT_LIMITS;

  return (
    <Card as="form" onSubmit={onSubmit} noValidate className="relative p-6 sm:p-10">
      {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg">Name</label>
          <input
            id="name" name="name" type="text" required autoComplete="name"
            maxLength={nameRule.max} value={values.name} onChange={update} placeholder="Your name"
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined}
            className={`${inputClass} ${inputState(errors.name)}`}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">Email</label>
          <input
            id="email" name="email" type="email" required autoComplete="email"
            maxLength={CONTACT_LIMITS.email.max} value={values.email} onChange={update} placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${inputClass} ${inputState(errors.email)}`}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="message" className="block text-sm font-medium text-fg">Message</label>
          <span className="font-mono text-[11px] text-subtle" aria-hidden="true">
            {values.message.length}/{msgRule.max}
          </span>
        </div>
        <textarea
          id="message" name="message" required rows={5} maxLength={msgRule.max}
          value={values.message} onChange={update} placeholder="What would you like to talk about?"
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputClass} ${inputState(errors.message)} resize-y`}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {status === 'error' && serverError && (
            <motion.p
              initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mt-5 rounded-lg border border-red-500/30 bg-red-500/5 px-3.5 py-3 text-sm text-red-600 dark:text-red-400"
            >
              {serverError}{' '}
              <a href={`mailto:${profile.email}`} className="underline underline-offset-2">Email me instead</a>.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-1.5 text-xs text-subtle">
          <Lock size={12} aria-hidden="true" />
          Your message is stored privately. Only I can read it.
        </p>
        <Button type="submit" variant="primary" disabled={sending}>
          {sending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {sending ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </Card>
  );
}

/** Italicizes the last word of an admin-editable heading, e.g. "Let's Build Something *Meaningful.*" */
function withAccent(text = '') {
  const i = text.trim().lastIndexOf(' ');
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)} <em>{text.slice(i + 1)}</em>
    </>
  );
}

const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function ContactLink({ href, label, value, Icon, external }) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      onClick={() => trackEvent('link_click', label)}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-accent-ring hover:shadow-soft"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-muted transition-colors group-hover:bg-accent-soft group-hover:text-accent">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-subtle">{label}</span>
        <span className="block truncate text-sm font-medium text-fg">{value}</span>
      </span>
      <ArrowUpRight size={16} className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" aria-hidden="true" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

export function Contact() {
  const channels = [
    { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, Icon: Mail },
    hasLink(links.linkedin) && { href: links.linkedin, label: 'LinkedIn', value: stripProtocol(links.linkedin), Icon: LinkedinIcon, external: true },
    hasLink(links.github) && { href: links.github, label: 'GitHub', value: stripProtocol(links.github), Icon: GithubIcon, external: true },
    hasLink(links.x) && { href: links.x, label: 'X (Twitter)', value: stripProtocol(links.x), Icon: XIcon, external: true },
    hasLink(links.medium) && { href: links.medium, label: 'Medium', value: stripProtocol(links.medium), Icon: MediumIcon, external: true },
    hasLink(links.leetcode) && { href: links.leetcode, label: 'LeetCode', value: stripProtocol(links.leetcode), Icon: LeetcodeIcon, external: true },
  ].filter(Boolean);

  return (
    <Section id="contact" tone="mist" eyebrow="Say hello" title={withAccent(contact.heading)} intro={contact.description}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
        <Reveal className="space-y-3">
          {channels.map((c) => (
            <ContactLink key={c.label} {...c} />
          ))}
          <p className="flex items-center gap-2 px-1 pt-3 text-sm text-subtle">
            <MapPin size={14} aria-hidden="true" />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
