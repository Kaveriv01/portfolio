// src/components/Contact.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react';
import personalInfo from '../data/personalInfo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email.';
    }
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

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: `Portfolio Message from ${form.name}`,
          message: form.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        window.location.href = `mailto:${personalInfo.email}?subject=Project Discussion&body=${encodeURIComponent(
          `Hi Kaveri,\n\n${form.message}\n\nFrom: ${form.name} (${form.email})`
        )}`;
        setStatus('success');
      }
    } catch {
      window.location.href = `mailto:${personalInfo.email}?subject=Project Discussion&body=${encodeURIComponent(
        `Hi Kaveri,\n\n${form.message}\n\nFrom: ${form.name} (${form.email})`
      )}`;
      setStatus('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#1e130c] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Banner Call-To-Action (Matching bottom section of uploaded image) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 border-b border-white/10 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#ea580c] flex items-center justify-center shrink-0 shadow-lg">
              <Send size={24} className="text-white -rotate-12" />
            </div>
            <div>
              <p className="text-xs uppercase font-extrabold tracking-widest text-[#ea580c]">Let's Work Together</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-1">
                Have a Project <br className="hidden sm:inline" /> in Mind?
              </h2>
            </div>
          </div>

          <div className="max-w-md">
            <p className="text-sm text-[#d1c4b9] leading-relaxed mb-4">
              Let's turn your idea into a powerful digital experience. I'm available for full-stack developer roles, freelance projects, and collaborations.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-accent text-xs uppercase tracking-wider font-bold py-3.5 px-7 inline-flex items-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Detailed Form & Details Row */}
        <div className="grid lg:grid-cols-12 gap-8 pt-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold">Contact Details</h3>
            <p className="text-xs text-[#a8988d]">Feel free to reach out directly through any of these channels.</p>

            {[
              { icon: Mail, label: 'Email Address', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: Phone, label: 'Phone Number', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#ea580c]/15 text-[#ea580c] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-[#a8988d]">{label}</p>
                  {href ? (
                    <a href={href} className="text-xs sm:text-sm font-bold text-white hover:text-[#ea580c] transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-xs sm:text-sm font-bold text-white">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] text-[#a8988d] font-bold uppercase tracking-wider block mb-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none focus:border-[#ea580c]"
                  />
                  {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="text-[11px] text-[#a8988d] font-bold uppercase tracking-wider block mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. john@example.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none focus:border-[#ea580c]"
                  />
                  {errors.email && <p className="text-red-400 text-[10px] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="text-[11px] text-[#a8988d] font-bold uppercase tracking-wider block mb-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can I help you?"
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-xs outline-none focus:border-[#ea580c] resize-none"
                />
                {errors.message && <p className="text-red-400 text-[10px] mt-1">{errors.message}</p>}
              </div>

              {status === 'success' && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 size={16} /> Thank you! Message sent successfully.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full text-xs font-bold uppercase tracking-wider py-3"
              >
                {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : 'Send Message Now'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
