import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeader } from './SectionHeader';
import { SocialLinks } from './SocialLinks';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      values.subject.trim() || 'Portfolio Inquiry'
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${personalData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard is unavailable
      window.location.href = `mailto:${personalData.contact.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const accessKey = personalData.contact.web3formsAccessKey.trim();
    if (!accessKey) {
      window.location.href = buildMailtoHref();
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const formData = new FormData();
      formData.append('access_key', accessKey);
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('subject', values.subject.trim());
      formData.append('message', values.message.trim());

      const response = await fetch(personalData.contact.web3formsEndpoint, {
        method: 'POST',
        body: formData,
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success) {
        setStatus('success');
        setStatusMessage(
          'Thank you! Your message has been sent. I will get back to you soon.'
        );
        setValues(initialValues);
      } else {
        setStatus('error');
        setStatusMessage(
          result.message ||
            'Could not send via the form service right now. You can use the direct email option below.'
        );
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        'Network error while sending the form. Use the direct email button below to send via your mail app.'
      );
    }
  };

  const inputBaseClass =
    'theme-surface w-full rounded-xl border bg-[var(--bg-secondary)]/80 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none';

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact & Resume"
          subtitle="Interested in collaborating, discussing an internship, or reviewing my CV? Reach out directly or download my latest resume."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Resume Card + Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            {/* Dedicated CV / Resume Card */}
            <div className="theme-surface rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg-card)] to-[var(--accent-soft)] p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Curriculum Vitae
                  </h3>
                  <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {personalData.resume.downloadFilename}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Download a copy of my latest resume or preview it directly in a
                new browser tab.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={personalData.resume.path}
                  download={personalData.resume.downloadFilename}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
                <a
                  href={personalData.resume.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Preview</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="theme-surface rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Direct Channels
              </h3>

              <div className="mt-4 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4.5 w-4.5 shrink-0 text-[var(--accent)]" />
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">Email</p>
                      <a
                        href={`mailto:${personalData.contact.email}`}
                        className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                      >
                        {personalData.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3.5">
                  <MapPin className="h-4.5 w-4.5 shrink-0 text-[var(--accent-secondary)]" />
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Location</p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {personalData.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                <p className="mb-3 text-xs font-medium tracking-wider text-[var(--text-muted)] uppercase">
                  Profiles
                </p>
                <SocialLinks showLabels />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="theme-surface min-w-0 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Have a question, project idea, or internship opportunity? Drop a
              note below.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    placeholder="Faisal Phansopkar"
                    aria-invalid={Boolean(errors.name)}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-rose-500'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-rose-500'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, subject: e.target.value }));
                    if (errors.subject)
                      setErrors((er) => ({ ...er, subject: undefined }));
                  }}
                  placeholder="Internship opportunity / Project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? 'border-rose-500'
                      : 'border-[var(--border-subtle)]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    if (errors.message)
                      setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  placeholder="Tell me a bit about what you are looking to build or discuss..."
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputBaseClass} resize-y ${
                    errors.message
                      ? 'border-rose-500'
                      : 'border-[var(--border-subtle)]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="space-y-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client instead</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg shadow-[var(--accent)]/20 transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Or send via mail app</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
