// src/components/Contact.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import personalInfo from '../data/personalInfo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim()) e.message = 'Message is required.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    // Replace with your real backend/email service endpoint:
    setStatus('error');
    // Example real submission (uncomment and update URL):
    // try {
    //   const res = await fetch('https://your-api.com/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(form),
    //   });
    //   if (res.ok) { setStatus('success'); setForm({ name:'', email:'', subject:'', message:'' }); }
    //   else setStatus('error');
    // } catch { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">Get in touch</p>
        <h2 className="section-heading gradient-text">Let's Build Something Great Together</h2>
        <p className="section-subheading">Have an opportunity, project idea, or collaboration in mind? Feel free to connect.</p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass p-5 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <Icon size={18} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white font-medium hover:text-purple-400 transition-colors">{value}</a>
                  ) : (
                    <p className="text-white font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              <a href={personalInfo.github} target="_blank" rel="noreferrer"
                className="glass p-3 rounded-xl text-gray-400 hover:text-purple-400 transition-colors">
                <Github size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                className="glass p-3 rounded-xl text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {[
              { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your Name' },
              { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
              { name: 'subject', label: 'Subject', type: 'text', placeholder: "What's this about?" },
            ].map(f => (
              <div key={f.name}>
                <label className="text-gray-400 text-sm block mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.name]}
                  onChange={e => setForm({ ...form, [f.name]: e.target.value })}
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm outline-none focus:border-purple-500 transition-colors ${errors[f.name] ? 'border-red-500/50' : 'border-white/10'}`}
                />
                {errors[f.name] && <p className="text-red-400 text-xs mt-1">{errors[f.name]}</p>}
              </div>
            ))}
            <div>
              <label className="text-gray-400 text-sm block mb-1.5">Message</label>
              <textarea
                rows={5}
                placeholder="Tell me more..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-600 text-sm outline-none focus:border-purple-500 transition-colors resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10'}`}
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <CheckCircle2 size={16} /> Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-amber-400 text-sm">
                <AlertCircle size={16} /> Please connect a backend email service to enable submissions.
              </div>
            )}

            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
