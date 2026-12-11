// src/components/Contact.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiSend,
  FiMail,
  FiPhone,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import personalInfo from '../data/personalInfo';

const projectTypes = [
  'MERN Web App',
  'E-commerce / Shopify / WordPress',
  'Frontend / UI Redesign',
  'AI Integration & Automation',
  'Full-Time / Freelance Role',
  'Other',
];

export default function Contact({ selectedProjectType }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: projectTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (selectedProjectType && projectTypes.includes(selectedProjectType)) {
      setForm((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) e.message = 'Please enter your message.';
    return e;
  };

  const buildMailtoHref = () => {
    const subject = `[Portfolio Inquiry] ${form.projectType} — ${form.name || 'New Inquiry'}`;
    const body = `Hi Kaveri,\n\nProject Type: ${form.projectType}\n\n${form.message}\n\nFrom: ${form.name} (${form.email})`;
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          project_type: form.projectType,
          _subject: `Portfolio Inquiry (${form.projectType}) from ${form.name}`,
          message: form.message,
        }),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      const data = await response.json().catch(() => null);
      if (data && (data.success === true || data.success === 'true')) {
        setStatus('success');
        setForm({
          name: '',
          email: '',
          projectType: form.projectType,
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 bg-gradient-to-r from-[#2B84F6] via-[#2563EB] to-[#3B82F6] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Yellow Tilted Note Card matching screenshot */}
          <motion.div
            initial={{ opacity: 0, rotate: -4, y: 12 }}
            whileInView={{ opacity: 1, rotate: -3, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="hidden lg:flex lg:col-span-3 justify-center"
          >
            <div className="relative bg-[#FACC15] text-[#0F2744] p-5 rounded-2xl shadow-xl border-4 border-white/90 w-56 text-center">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <p className="font-script text-2xl font-bold leading-tight text-[#0F2744]">
                  Let's create <br /> something <br /> amazing!
                </p>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-mono font-bold text-[#0F2744]">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span>Open for Projects</span>
              </div>
            </div>
          </motion.div>

          {/* Right Form & Direct Contact */}
          <div className="lg:col-span-9 space-y-5">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
                Have an Idea? Let's Make It Real.
              </h2>
              <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-2xl">
                I'd love to hear about your project. Choose a project type, send a message, or reach out directly on WhatsApp or email.
              </p>
            </div>

            {/* Project Type Pills */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2" role="radiogroup" aria-label="Project Type">
              {projectTypes.map((type) => {
                const selected = form.projectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setForm((prev) => ({ ...prev, projectType: type }))}
                    className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all text-left max-w-full ${
                      selected
                        ? 'bg-[#FACC15] text-[#0F2744] shadow-sm font-bold'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            {/* Responsive Contact Form (pill row on desktop, stacked/2-col on mobile & tablet) */}
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 items-start">
                <div className="md:col-span-1 lg:col-span-3 min-w-0">
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white text-[#0F2744] placeholder-[#55657B] rounded-2xl lg:rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#FACC15] shadow-sm"
                  />
                  {errors.name && <p className="text-[#FEF08A] text-xs mt-1.5 pl-3">{errors.name}</p>}
                </div>

                <div className="md:col-span-1 lg:col-span-3 min-w-0">
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white text-[#0F2744] placeholder-[#55657B] rounded-2xl lg:rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#FACC15] shadow-sm"
                  />
                  {errors.email && <p className="text-[#FEF08A] text-xs mt-1.5 pl-3">{errors.email}</p>}
                </div>

                <div className="md:col-span-2 lg:col-span-4 min-w-0">
                  <label htmlFor="contact-message" className="sr-only">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    placeholder="Your Message / Project Details"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white text-[#0F2744] placeholder-[#55657B] rounded-2xl lg:rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#FACC15] shadow-sm min-h-[88px] lg:min-h-[44px] lg:h-[44px] resize-y lg:resize-none leading-snug block"
                  />
                  {errors.message && <p className="text-[#FEF08A] text-xs mt-1.5 pl-3">{errors.message}</p>}
                </div>

                <div className="md:col-span-2 lg:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-yellow w-full md:w-auto lg:w-full min-h-[44px] py-3 px-6 lg:px-4 text-sm whitespace-nowrap disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <FiLoader size={15} className="animate-spin" />
                    ) : (
                      <>
                        <span>Send</span>
                        <FiSend size={14} />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {status === 'success' && (
                <div className="p-3 rounded-2xl bg-white text-[#0F2744] text-xs sm:text-sm font-medium flex items-center gap-2 shadow-sm">
                  <FiCheckCircle size={16} className="text-emerald-600 shrink-0" />
                  <span>Your inquiry was delivered via FormSubmit. Thank you — I'll reply shortly.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-2xl bg-[#0C1E35] text-white text-xs space-y-2 shadow-sm">
                  <div className="flex items-start gap-2">
                    <FiAlertCircle size={16} className="text-[#FACC15] shrink-0 mt-0.5" />
                    <span>
                      Automated FormSubmit delivery could not be confirmed right now. Please send directly via Email or WhatsApp:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <a
                      href={buildMailtoHref()}
                      className="px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#0F2744] text-xs font-bold"
                    >
                      Open Email App
                    </a>
                    <a
                      href={personalInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold hover:bg-white/25"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </form>

            {/* Quick Contact Strip */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 text-xs">
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors font-semibold"
              >
                <FaWhatsapp size={14} className="text-[#FACC15] shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors font-semibold max-w-full min-w-0"
              >
                <FiMail size={13} className="text-[#FACC15] shrink-0" />
                <span className="truncate">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors font-semibold"
              >
                <FiPhone size={13} className="text-[#FACC15]" />
                <span>{personalInfo.phone}</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors font-semibold"
              >
                <FiLinkedin size={13} className="text-[#FACC15]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors font-semibold"
              >
                <FiGithub size={13} className="text-[#FACC15]" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
