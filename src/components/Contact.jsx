import React, { useEffect, useRef, useState } from 'react';
import {
  FiCheck,
  FiCode,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { PROFILE } from '../data/profile';
import { isValidEmail, sanitizeTextInput } from '../utils/security';

const COOLDOWN_MS = 30_000;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '', // honeypot field
};

function validateForm(values) {
  const errors = {};
  const name = sanitizeTextInput(values.name, 100);
  const email = sanitizeTextInput(values.email, 254);
  const subject = sanitizeTextInput(values.subject, 140);
  const message = sanitizeTextInput(values.message, 2500);

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please add a brief subject (at least 3 characters).';
  }
  if (message.length < 15) {
    errors.message = 'Please include a message of at least 15 characters.';
  }

  return { errors, sanitized: { name, email, subject, message } };
}

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastSubmitRef = useRef(0);
  const copyTimerRef = useRef(null);

  const hasFormBackend = Boolean(PROFILE.formspreeEndpoint);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        message: `Could not copy automatically. Email address: ${PROFILE.email}`,
      });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.company.trim() !== '') {
      setFormData(INITIAL_FORM);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < COOLDOWN_MS) {
      const waitSeconds = Math.ceil((COOLDOWN_MS - (now - lastSubmitRef.current)) / 1000);
      setStatus({
        type: 'error',
        message: `Please wait ${waitSeconds}s before submitting again.`,
      });
      return;
    }

    const { errors: validationErrors, sanitized } = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields and try again.',
      });
      return;
    }

    setErrors({});

    if (hasFormBackend) {
      setSubmitting(true);
      setStatus({ type: 'idle', message: '' });
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10_000);

      try {
        const response = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(sanitized),
          signal: controller.signal,
          credentials: 'omit',
        });

        if (!response.ok) {
          throw new Error(`Submission failed (HTTP ${response.status})`);
        }

        lastSubmitRef.current = Date.now();
        setFormData(INITIAL_FORM);
        setStatus({
          type: 'success',
          message: 'Message received. Thank you for reaching out—I will reply soon.',
        });
      } catch {
        setStatus({
          type: 'error',
          message: `Delivery failed right now. Please email ${PROFILE.email} directly.`,
        });
      } finally {
        clearTimeout(timeout);
        setSubmitting(false);
      }
      return;
    }

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      sanitized.subject
    )}&body=${encodeURIComponent(
      `Name: ${sanitized.name}\nEmail: ${sanitized.email}\n\n${sanitized.message}`
    )}`;

    lastSubmitRef.current = Date.now();
    setStatus({
      type: 'info',
      message:
        'Opened your email client with a pre-filled draft. Send it from there to complete delivery (no backend form service is configured yet).',
    });
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="section-band bg-bg-secondary">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="section-kicker mb-3">07 · Contact</p>
            <h2 className="section-title mb-4">Get in touch</h2>
            <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-8 max-w-md">
              Available for software engineering and data science internship conversations,
              project collaborations, or technical feedback.
            </p>

            <dl className="border-t border-border divide-y divide-border text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <FiMail size={16} className="text-ink-muted shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-muted mb-0.5">Email</dt>
                    <dd className="truncate">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-ink-primary hover:text-accent transition-colors duration-150 break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 h-8 px-2.5 inline-flex items-center gap-1.5 rounded-control bg-bg-elevated border border-border text-xs text-ink-secondary hover:text-ink-primary hover:border-border-strong transition-colors duration-150"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck size={13} className="text-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center gap-3">
                <FiMapPin size={16} className="text-ink-muted shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-ink-muted mb-0.5">Location</dt>
                  <dd className="text-ink-primary">{PROFILE.location}</dd>
                </div>
              </div>

              <div className="py-4 flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                >
                  <FiGithub size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                >
                  <FiLinkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                >
                  <FiCode size={16} aria-hidden="true" />
                  <span>LeetCode</span>
                </a>
              </div>
            </dl>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-bg-primary border border-border rounded-card p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-border">
                <h3 className="text-base font-medium text-ink-primary">Send a message</h3>
                <span className="font-mono text-xs text-ink-muted">
                  {hasFormBackend ? 'Direct delivery enabled' : 'Opens pre-filled email draft'}
                </span>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-ink-secondary mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full h-11 rounded-control bg-bg-elevated border px-3.5 text-sm text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-accent transition-colors duration-150 ${
                      errors.name ? 'border-tone-danger' : 'border-border'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-tone-danger">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-ink-secondary mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full h-11 rounded-control bg-bg-elevated border px-3.5 text-sm text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-accent transition-colors duration-150 ${
                      errors.email ? 'border-tone-danger' : 'border-border'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-tone-danger">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-ink-secondary mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={140}
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship inquiry"
                  className={`w-full h-11 rounded-control bg-bg-elevated border px-3.5 text-sm text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-accent transition-colors duration-150 ${
                    errors.subject ? 'border-tone-danger' : 'border-border'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-tone-danger">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-ink-secondary mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2500}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Role, project details, or question"
                  className={`w-full rounded-control bg-bg-elevated border px-3.5 py-3 text-sm text-ink-primary placeholder:text-ink-muted/70 focus:outline-none focus:border-accent transition-colors duration-150 resize-y ${
                    errors.message ? 'border-tone-danger' : 'border-border'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-tone-danger">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 rounded-control border text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'bg-accent-muted border-accent/40 text-ink-primary'
                      : status.type === 'error'
                        ? 'bg-bg-elevated border-tone-danger/60 text-tone-danger'
                        : 'bg-bg-elevated border-border text-ink-secondary'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting
                  ? 'Sending…'
                  : hasFormBackend
                    ? 'Send message'
                    : 'Open email draft'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
