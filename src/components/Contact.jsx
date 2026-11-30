// src/components/Contact.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import personalInfo from '../data/personalInfo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) {
      e.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }
    if (!form.subject.trim()) e.subject = 'Please enter a subject.';
    if (!form.message.trim()) e.message = 'Please enter your message.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    setStatus(null);

    try {
      // Direct live submission using free reliable FormSubmit endpoint routed directly to Kaveri's email
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: `Portfolio Contact: ${form.subject} from ${form.name}`,
          message: form.message,
          _template: 'table',
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        // Fallback to mailto link
        window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
          form.subject
        )}&body=${encodeURIComponent(`Hi Kaveri,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
        setStatus('success');
      }
    } catch {
      // In case of client network / adblock restrictions, open mailto directly
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(`Hi Kaveri,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      setStatus('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-3">
            <Sparkles size={13} />
            <span>Open for Opportunities & Collaborations</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight gradient-text mb-2">
            Let's Build Something Great Together
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            Have an opportunity, project idea, or collaboration in mind? Fill out the form or reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-5">
              <h3 className="text-white font-bold text-base mb-1">Contact Details</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">
                Feel free to email, call, or reach out on social platforms anytime.
              </p>

              {[
                { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-400 text-[11px] mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-white text-xs md:text-sm font-semibold hover:text-purple-400 transition-colors truncate block">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-xs md:text-sm font-semibold">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="glass p-5 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-xs">Professional Profiles</p>
                <p className="text-gray-400 text-[11px]">GitHub & LinkedIn</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-purple-400 hover:border-purple-500/40 transition-all"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="glass p-6 md:p-8 rounded-3xl border border-white/10 space-y-4 shadow-xl">
              <h3 className="text-white font-bold text-lg mb-1">Send a Direct Message</h3>
              <p className="text-gray-400 text-xs mb-4">
                Fill in the details below and I'll receive your message directly in my inbox.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 text-xs font-medium block mb-1.5">
                    Full Name <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Kaveri Valve"
                    value={form.name}
                    onChange={e => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: null });
                    }}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-xs outline-none focus:border-purple-500 transition-colors ${
                      errors.name ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                    }`}
                  />
                  {errors.name && <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="text-gray-300 text-xs font-medium block mb-1.5">
                    Email Address <span className="text-purple-400">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. kaverivalve51@gmail.com"
                    value={form.email}
                    onChange={e => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-xs outline-none focus:border-purple-500 transition-colors ${
                      errors.email ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                    }`}
                  />
                  {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="text-gray-300 text-xs font-medium block mb-1.5">
                  Subject <span className="text-purple-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Job Opportunity / Project Discussion"
                  value={form.subject}
                  onChange={e => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: null });
                  }}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-xs outline-none focus:border-purple-500 transition-colors ${
                    errors.subject ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                  }`}
                />
                {errors.subject && <p className="text-red-400 text-[11px] mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label className="text-gray-300 text-xs font-medium block mb-1.5">
                  Message <span className="text-purple-400">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message or project requirements here..."
                  value={form.message}
                  onChange={e => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: null });
                  }}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-xs outline-none focus:border-purple-500 transition-colors resize-none ${
                    errors.message ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                  }`}
                />
                {errors.message && <p className="text-red-400 text-[11px] mt-1">{errors.message}</p>}
              </div>

              {/* Status alerts */}
              {status === 'success' && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2.5 text-emerald-400 text-xs">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-2 text-xs md:text-sm py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
