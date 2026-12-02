// src/components/Contact.jsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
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
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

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
    <section id="contact" className="py-20 sm:py-28 bg-[#21140E] text-[#F5F0E8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Top Headline Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between pb-12 border-b border-white/10 gap-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
              <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#F05A16]">
                Let's Work Together
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06]">
              Have an Idea? <br className="hidden sm:inline" />
              <span className="text-[#F05A16]">Let's Make It Real.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm sm:text-base text-[#E8DED1]/80 leading-relaxed">
              Available for freelance web builds, MERN Stack engineering, e-commerce storefronts, and AI-powered automation projects.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                as="a"
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-xs uppercase tracking-wider px-6 py-3"
              >
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </MagneticButton>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-5 py-3 rounded-full text-xs uppercase tracking-wider font-semibold border border-[#F5F0E8]/25 text-[#F5F0E8] hover:border-[#F05A16] hover:text-[#F05A16] transition-colors inline-flex items-center gap-2"
              >
                <span>Email Directly</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Form & Direct Channels */}
        <div className="grid lg:grid-cols-12 gap-10 pt-12 items-start">
          {/* Left: Direct Channels & Socials */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">Direct Contact</h3>
            <p className="text-xs sm:text-sm text-[#C2B5AC]">
              Reach out through email, phone, WhatsApp, or social links.
            </p>

            {[
              {
                icon: Mail,
                label: 'Email',
                value: personalInfo.email,
                href: `mailto:${personalInfo.email}`,
              },
              {
                icon: Phone,
                label: 'Phone / WhatsApp',
                value: personalInfo.phone,
                href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
              },
              {
                icon: MapPin,
                label: 'Location',
                value: personalInfo.location,
                href: null,
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F05A16]/15 text-[#F05A16] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#C2B5AC]">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-bold text-white hover:text-[#F05A16] transition-colors break-all"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-bold text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* LinkedIn & GitHub */}
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#F05A16] transition-colors flex items-center justify-between text-xs font-bold"
              >
                <span className="inline-flex items-center gap-2">
                  <FiLinkedin size={16} className="text-[#F05A16]" />
                  LinkedIn
                </span>
                <ArrowUpRight size={14} className="text-[#C2B5AC]" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[140px] p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#F05A16] transition-colors flex items-center justify-between text-xs font-bold"
              >
                <span className="inline-flex items-center gap-2">
                  <FiGithub size={16} className="text-[#F05A16]" />
                  GitHub
                </span>
                <ArrowUpRight size={14} className="text-[#C2B5AC]" />
              </a>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/12 space-y-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  Start a Project Inquiry
                </h3>
                <p className="text-xs text-[#C2B5AC]">
                  Select what you're looking to build and share a few details below.
                </p>
              </div>

              {/* Project Type Pills */}
              <div>
                <span className="text-[11px] font-mono text-[#C2B5AC] font-bold uppercase tracking-wider block mb-2.5">
                  Project Type
                </span>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Project Type">
                  {projectTypes.map((type) => {
                    const selected = form.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setForm((prev) => ({ ...prev, projectType: type }))}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
                          selected
                            ? 'bg-[#F05A16] text-white border-[#F05A16] shadow-sm'
                            : 'bg-white/[0.04] text-[#E8DED1] border-white/12 hover:border-[#F05A16]/60'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-[11px] font-mono text-[#C2B5AC] font-bold uppercase tracking-wider block mb-1.5"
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
                    className="w-full bg-[#180E0A] border border-white/15 rounded-xl px-4 py-3 text-[#F5F0E8] text-sm outline-none focus:border-[#F05A16] transition-colors"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-[11px] font-mono text-[#C2B5AC] font-bold uppercase tracking-wider block mb-1.5"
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
                    className="w-full bg-[#180E0A] border border-white/15 rounded-xl px-4 py-3 text-[#F5F0E8] text-sm outline-none focus:border-[#F05A16] transition-colors"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="text-[11px] font-mono text-[#C2B5AC] font-bold uppercase tracking-wider block mb-1.5"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me about your goals, timeline, or features..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#180E0A] border border-white/15 rounded-xl px-4 py-3 text-[#F5F0E8] text-sm outline-none focus:border-[#F05A16] transition-colors resize-none"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
              </div>

              {status === 'success' && (
                <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="shrink-0" />
                  <span>Your inquiry was delivered via FormSubmit. Thank you — I'll reply shortly.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-[#F05A16]/15 border border-[#F05A16]/40 text-[#F5F0E8] text-xs sm:text-sm space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={17} className="text-[#F05A16] shrink-0 mt-0.5" />
                    <span>
                      The automated FormSubmit endpoint could not confirm delivery right now (first-time FormSubmit activation or network block). Please send directly via Email or WhatsApp:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <a
                      href={buildMailtoHref()}
                      className="px-3.5 py-1.5 rounded-full bg-[#F05A16] text-white text-xs font-bold hover:bg-[#D94B0B] transition-colors"
                    >
                      Open in Email App
                    </a>
                    <a
                      href={personalInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full text-xs sm:text-sm uppercase tracking-wider py-4 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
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
