// src/components/Contact.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FiSend,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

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
    if (!form.message.trim()) e.message = 'Please share a brief overview of your idea or requirement.';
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
      className="py-14 sm:py-20 bg-[#0D0D16] light:bg-[#ECECF6] border-t border-white/10 light:border-black/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#2563EB]/12 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 border-b border-white/10 light:border-black/10 gap-5"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
                Let's Work Together
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#F4F4F8] light:text-[#0F0F1A]">
              Have an Idea? <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#2563EB] bg-clip-text text-transparent">
                Let's Make It Real.
              </span>
            </h2>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] leading-relaxed">
              Available for freelance web builds, MERN Stack engineering, e-commerce storefronts, and AI-powered automation projects.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <MagneticButton
                as="a"
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-xs uppercase tracking-wider px-5 py-2.5 sm:py-3"
              >
                <FaWhatsapp size={15} />
                <span>Chat on WhatsApp</span>
              </MagneticButton>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-outline-warm text-xs uppercase tracking-wider px-5 py-2.5 sm:py-3"
              >
                <span>Email Directly</span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 pt-8 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
              Direct Contact
            </h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                {
                  icon: FiMail,
                  label: 'Email',
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: FiPhone,
                  label: 'Phone / WhatsApp',
                  value: personalInfo.phone,
                  href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
                },
                {
                  icon: FiMapPin,
                  label: 'Location',
                  value: personalInfo.location,
                  href: null,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="gradient-border-card p-3.5 rounded-2xl bg-[#11111C] light:bg-white flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD] light:text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#A1A1B5]">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-xs sm:text-sm font-bold text-[#F4F4F8] light:text-[#0F0F1A] hover:text-[#C4B5FD] transition-colors break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex gap-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-border-card flex-1 p-3.5 rounded-2xl bg-[#11111C] light:bg-white flex items-center justify-between text-xs font-bold text-[#F4F4F8] light:text-[#0F0F1A]"
              >
                <span className="inline-flex items-center gap-2">
                  <FiLinkedin size={15} className="text-[#8B5CF6]" />
                  LinkedIn
                </span>
                <FiArrowUpRight size={14} className="text-[#A1A1B5]" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-border-card flex-1 p-3.5 rounded-2xl bg-[#11111C] light:bg-white flex items-center justify-between text-xs font-bold text-[#F4F4F8] light:text-[#0F0F1A]"
              >
                <span className="inline-flex items-center gap-2">
                  <FiGithub size={15} className="text-[#2563EB]" />
                  GitHub
                </span>
                <FiArrowUpRight size={14} className="text-[#A1A1B5]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="gradient-border-card p-5 sm:p-7 rounded-3xl bg-[#11111C] light:bg-white space-y-4 shadow-card"
            >
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F8] light:text-[#0F0F1A] mb-0.5">
                  Start a Project Inquiry
                </h3>
                <p className="text-xs text-[#A1A1B5] light:text-[#52526B]">
                  Select what you're looking to build and share a few details below.
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-[#C4B5FD] light:text-[#6D28D9] font-bold uppercase tracking-wider block mb-2">
                  Project Type
                </span>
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
                        className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all border ${
                          selected
                            ? 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white border-transparent shadow-sm'
                            : 'bg-[#09090F] light:bg-[#F6F6FB] text-[#A1A1B5] light:text-[#52526B] border-white/10 light:border-black/10 hover:border-[#8B5CF6]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-[11px] font-mono text-[#A1A1B5] font-bold uppercase tracking-wider block mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#09090F] light:bg-[#F6F6FB] border border-white/15 light:border-black/15 rounded-xl px-3.5 py-2.5 text-[#F4F4F8] light:text-[#0F0F1A] text-sm outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-[11px] font-mono text-[#A1A1B5] font-bold uppercase tracking-wider block mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#09090F] light:bg-[#F6F6FB] border border-white/15 light:border-black/15 rounded-xl px-3.5 py-2.5 text-[#F4F4F8] light:text-[#0F0F1A] text-sm outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-[11px] font-mono text-[#A1A1B5] font-bold uppercase tracking-wider block mb-1"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="Tell me about your goals, timeline, or features..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#09090F] light:bg-[#F6F6FB] border border-white/15 light:border-black/15 rounded-xl px-3.5 py-2.5 text-[#F4F4F8] light:text-[#0F0F1A] text-sm outline-none focus:border-[#8B5CF6] transition-colors resize-none"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              {status === 'success' && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-2">
                  <FiCheckCircle size={16} className="shrink-0" />
                  <span>Your inquiry was delivered via FormSubmit. Thank you — I'll reply shortly.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#F4F4F8] light:text-[#0F0F1A] text-xs space-y-2">
                  <div className="flex items-start gap-2">
                    <FiAlertCircle size={16} className="text-[#C4B5FD] shrink-0 mt-0.5" />
                    <span>
                      Automated FormSubmit delivery could not be confirmed right now. Please reach out directly via Email or WhatsApp:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <a
                      href={buildMailtoHref()}
                      className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white text-xs font-bold"
                    >
                      Open Email App
                    </a>
                    <a
                      href={personalInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full bg-white/10 light:bg-black/10 text-xs font-bold"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full text-xs sm:text-sm uppercase tracking-wider py-3.5 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader size={16} className="animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <FiSend size={15} />
                    <span>Send Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
