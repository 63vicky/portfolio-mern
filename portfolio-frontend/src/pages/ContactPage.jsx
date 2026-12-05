import { useState } from 'react';
import {
  EnvelopeIcon,
  PhoneIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  PaperAirplaneIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { usePortfolio } from '../context/PortfolioContext';
import { sendMessage } from '../services/messageService';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';

const ContactPage = () => {
  const { user } = usePortfolio();

  const [formData, setFormData] = useState({
    senderName: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) {
      setApiError(null);
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.senderName.trim()) {
      errors.senderName = 'Please enter your name.';
    }
    if (!formData.subject.trim()) {
      errors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
      setSubmitting(true);
      setApiError(null);
      setFieldErrors({});

      await sendMessage({
        senderName: formData.senderName.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setSuccess(true);
      setFormData({
        senderName: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      console.error('Error sending message:', err);
      setApiError(
        err?.response?.data?.message ||
          'Failed to send message. Please try again later.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    if (!user?.email) return;
    try {
      await navigator.clipboard.writeText(user.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-surface-ground">
      <div className="container">
        <Reveal>
          <SectionHeader
            index="01 / Connect"
            title="Get in Touch"
            subtitle="Have a project in mind, a role to discuss, or a technical question? Send a direct note below."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Contact Panel */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <aside className="rounded-2xl border border-line bg-surface-elevated p-6 sm:p-8 space-y-8 shadow-editorial">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                  Direct Channels
                </p>
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  Prefer email or social channels? Reach out directly and I will respond promptly.
                </p>
              </div>

              <div className="space-y-4">
                {user?.email && (
                  <div className="rounded-xl border border-line bg-surface-subtle/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <EnvelopeIcon
                          className="h-5 w-5 text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                            Email
                          </p>
                          <a
                            href={`mailto:${user.email}`}
                            className="text-sm font-medium text-ink-primary hover:text-accent transition-colors break-all"
                          >
                            {user.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 font-mono text-xs text-ink-secondary hover:border-accent hover:text-accent transition-colors shrink-0"
                      >
                        {copied ? (
                          <>
                            <CheckIcon className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <ClipboardDocumentIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {user?.phone && (
                  <div className="rounded-xl border border-line bg-surface-subtle/60 p-4">
                    <div className="flex items-start gap-3">
                      <PhoneIcon
                        className="h-5 w-5 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                          Phone
                        </p>
                        <a
                          href={`tel:${user.phone}`}
                          className="text-sm font-medium text-ink-primary hover:text-accent transition-colors"
                        >
                          {user.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {(user?.githubURL || user?.linkedinURL || user?.twitterURL) && (
                <div className="pt-6 border-t border-line">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-4">
                    Social Profiles
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {user?.githubURL && (
                      <a
                        href={user.githubURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-subtle px-3.5 py-2 text-xs font-mono text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                      </a>
                    )}
                    {user?.linkedinURL && (
                      <a
                        href={user.linkedinURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-subtle px-3.5 py-2 text-xs font-mono text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        LinkedIn
                      </a>
                    )}
                    {user?.twitterURL && (
                      <a
                        href={user.twitterURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-subtle px-3.5 py-2 text-xs font-mono text-ink-secondary hover:border-accent hover:text-accent transition-colors"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                        </svg>
                        Twitter
                      </a>
                    )}
                  </div>
                </div>
              )}
            </aside>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-surface-elevated p-6 sm:p-8 shadow-editorial">
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-2">
                  Message Form
                </p>
                <h2 className="font-display text-2xl font-bold text-ink-primary">
                  Send a Message
                </h2>
              </div>

              {success ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon
                      className="h-6 w-6 text-emerald-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-primary">
                        Message sent successfully
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        Thank you for reaching out. I have received your note and will get back to you soon.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="inline-flex items-center rounded-lg border border-line-strong bg-surface-elevated px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-ink-primary hover:border-accent hover:text-accent transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {apiError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
                    >
                      <ExclamationTriangleIcon
                        className="h-5 w-5 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{apiError}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="senderName"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="senderName"
                      name="senderName"
                      type="text"
                      autoComplete="name"
                      value={formData.senderName}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      aria-invalid={Boolean(fieldErrors.senderName)}
                      aria-describedby={
                        fieldErrors.senderName ? 'senderName-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-surface-ground px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 transition-colors ${
                        fieldErrors.senderName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-line focus:border-accent focus:ring-accent/20'
                      }`}
                    />
                    {fieldErrors.senderName && (
                      <p
                        id="senderName-error"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {fieldErrors.senderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project collaboration, role inquiry..."
                      aria-invalid={Boolean(fieldErrors.subject)}
                      aria-describedby={
                        fieldErrors.subject ? 'subject-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-surface-ground px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 transition-colors ${
                        fieldErrors.subject
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-line focus:border-accent focus:ring-accent/20'
                      }`}
                    />
                    {fieldErrors.subject && (
                      <p
                        id="subject-error"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, or how I can help..."
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? 'message-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-surface-ground px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-2 transition-colors resize-y ${
                        fieldErrors.message
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-line focus:border-accent focus:ring-accent/20'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                      >
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white dark:text-surface-ground hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                      >
                        {submitting ? (
                          <>
                            <span
                              className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                              aria-hidden="true"
                            />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <PaperAirplaneIcon className="h-4 w-4" aria-hidden="true" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
