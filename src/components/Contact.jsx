import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

// ─── EmailJS config ───────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create a Service (Gmail etc.) → copy Service ID
// 3. Create an Email Template → copy Template ID
// 4. Go to Account → copy your Public Key
const EMAILJS_SERVICE_ID  = 'service_qrs0zsd';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
// ─────────────────────────────────────────────────────────────────

const INIT = { name: '', email: '', message: '' };

const CONTACT_LINKS = [
  { icon: <FiMail size={18} />, label: 'Email', value: 'faisaldeveloper0@gmail.com', href: 'faisaldeveloper0@example.com' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/faisal-iqbal-dev', href: 'www.linkedin.com/in/faisal-iqbal-dev' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/faisal07374', href: 'https://github.com/faisal07374?tab=repositories' },
];

export default function Contact() {
  const [form, setForm] = useState(INIT);
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
  const [errMsg, setErrMsg] = useState('');

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrMsg('');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(INIT);
    } catch {
      setStatus('error');
      setErrMsg('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-28 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-xs font-mono text-accent tracking-widest uppercase mb-3">Contact</p>
          <h2 className="text-4xl font-bold mb-4">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className="text-slate-400 max-w-lg">
            Open to full-time roles, freelance projects, and interesting collaborations.
            I'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {CONTACT_LINKS.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="card p-4 flex items-center gap-4 hover:border-accent/60 transition-all group"
              >
                <span className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                  {icon}
                </span>
                <div>
                  <p className="text-xs font-mono text-muted">{label}</p>
                  <p className="text-sm text-slate-200">{value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-8 flex flex-col gap-5"
          >
            {status === 'success' && (
              <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-4 py-3">
                <FiCheckCircle /> Message sent! I'll be in touch soon.
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                <FiAlertCircle /> {errMsg}
              </div>
            )}

            {[
              { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-xs font-mono text-muted">{label}</label>
                <input
                  id={id} name={id} type={type} placeholder={placeholder}
                  value={form[id]} onChange={handleChange} required
                  className="bg-bg border border-border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-muted/50 outline-none focus:border-accent transition-colors"
                />
              </div>
            ))}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs font-mono text-muted">Message</label>
              <textarea
                id="message" name="message" rows={5}
                placeholder="Tell me about your project..."
                value={form.message} onChange={handleChange} required
                className="bg-bg border border-border rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-muted/50 outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {status === 'loading' ? 'Sending...' : (<><FiSend size={15} /> Send Message</>)}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}