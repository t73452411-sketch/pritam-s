import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
} from 'lucide-react';
import { contactData } from '../../data';

function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const inputClass =
  'w-full rounded-xl bg-[#0a0d14]/80 border border-white/[0.09] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10';

export function ContactApp() {
  const copyTimerRef = useRef(null);
  const [copyState, setCopyState] = useState('idle');
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    },
    []
  );

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactData.email);
      } else {
        const input = document.createElement('textarea');
        input.value = contactData.email;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(input);
        if (!copied) throw new Error('Copy command failed');
      }

      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopyState('idle'), 2200);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please add a little more detail.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', projectType: '', message: '' });
    }
  };

  const sanitizedPhone = contactData.phone.replace(/[^\d+]/g, '');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-5"
        >
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/[0.08] border border-emerald-300/20 px-3 py-1.5 text-[11px] font-medium text-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
              </span>
              Available for Opportunities
            </span>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Let&apos;s Build Something Immersive
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
                Open to game studio collaborations, freelance environment art,
                and 3D generalist opportunities. Based in Mumbai, India.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.35 }}
              className="rounded-2xl bg-white/[0.035] border border-white/[0.08] p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-blue-400/[0.08] border border-blue-300/10 flex items-center justify-center text-blue-200 shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactData.email}`}
                    className="block text-sm font-medium text-white truncate hover:text-blue-200 transition"
                  >
                    {contactData.email}
                  </a>
                  <a
                    href={`tel:${sanitizedPhone}`}
                    className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"
                  >
                    <Phone className="w-3 h-3" />
                    {contactData.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.05] hover:bg-white/[0.1] px-3 py-2 text-[11px] font-medium text-slate-200 transition cursor-pointer"
              >
                {copyState === 'copied' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'error'
                    ? 'Try Again'
                    : 'Copy Email'}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.35 }}
              className="rounded-2xl bg-white/[0.035] border border-white/[0.08] p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-400/[0.08] border border-blue-300/10 flex items-center justify-center text-blue-200 shrink-0">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Location
                </p>
                <p className="text-sm font-medium text-white">
                  Mumbai, Maharashtra, India
                </p>
                <p className="text-xs text-slate-400">IST (UTC+5:30)</p>
              </div>
            </motion.div>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Socials
            </p>
            <div className="flex flex-wrap gap-3">
              <SocialLink
                href={contactData.linkedin.url}
                label="LinkedIn"
                icon={<LinkedInIcon />}
              />
              {contactData.otherSocials.map((social) => (
                <SocialLink
                  key={social.id}
                  href={social.url}
                  label={social.label}
                  icon={
                    social.id === 'artstation' ? (
                      <Palette className="w-5 h-5" />
                    ) : (
                      <ExternalLink className="w-5 h-5" />
                    )
                  }
                />
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.38 }}
          className="rounded-3xl bg-white/[0.035] border border-white/[0.09] p-5 sm:p-6 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.9)]"
        >
          <div className="mb-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-300/80">
              Start a conversation
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Send a Message
            </h2>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field label="Name" error={errors.name}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@studio.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                className={inputClass}
              />
            </Field>

            <Field label="Project Type">
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="">Select a project type</option>
                <option value="Studio Role">Studio Role</option>
                <option value="Freelance / Commission">
                  Freelance / Commission
                </option>
                <option value="Collaboration">Collaboration</option>
                <option value="Just saying hi">Just saying hi</option>
              </select>
            </Field>

            <Field label="Message" error={errors.message}>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or role..."
                rows={5}
                aria-invalid={Boolean(errors.message)}
                className={`${inputClass} resize-none`}
              />
            </Field>

            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 hover:bg-blue-400 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-16px_rgba(59,130,246,0.9)] transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Send Message
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <AnimatePresence mode="wait">
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-emerald-300/20 bg-emerald-400/[0.08] px-3.5 py-3 text-xs text-emerald-200"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  Message received! I&apos;ll get back to you soon.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.section>
      </div>

      <footer className="border-t border-white/[0.08] pt-5">
        <p className="text-xs text-slate-500">
          © 2026 Pritam Patil. 3D Generalist &amp; Environment Artist.
        </p>
      </footer>

      <AnimatePresence>
        {copyState !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            className={`fixed bottom-14 left-1/2 -translate-x-1/2 z-50 rounded-full border px-4 py-2 text-xs font-medium shadow-xl backdrop-blur-xl ${
              copyState === 'copied'
                ? 'border-emerald-300/25 bg-emerald-950/90 text-emerald-200'
                : 'border-rose-300/25 bg-rose-950/90 text-rose-200'
            }`}
          >
            {copyState === 'copied'
              ? 'Copied!'
              : 'Unable to copy. Please copy manually.'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[11px] font-medium text-slate-300">
        {label}
      </label>
      {children}
      {error && <p className="text-[11px] text-rose-300">{error}</p>}
    </div>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.09] hover:border-blue-300/35 hover:bg-blue-400/[0.08] hover:shadow-[0_0_22px_rgba(59,130,246,0.12)] flex items-center justify-center text-slate-300 hover:text-blue-200 transition"
    >
      {icon}
      <span className="sr-only">{label}</span>
    </a>
  );
}
