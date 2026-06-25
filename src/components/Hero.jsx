import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi';

const ROLES = ['Full Stack Developer', 'MERN Stack Developer', 'React Specialist', 'Node.js Developer'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = ROLES[roleIdx];
    let i = typing ? 0 : current.length;
    let timer;

    if (typing) {
      timer = setInterval(() => {
        setDisplayed(current.slice(0, ++i));
        if (i >= current.length) { clearInterval(timer); setTimeout(() => setTyping(false), 2000); }
      }, 65);
    } else {
      timer = setInterval(() => {
        setDisplayed(current.slice(0, --i));
        if (i <= 0) { clearInterval(timer); setRoleIdx((p) => (p + 1) % ROLES.length); setTyping(true); }
      }, 35);
    }
    return () => clearInterval(timer);
  }, [roleIdx, typing]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]" />
      {/* Glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">
        {/* Available badge */}
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse2" />
          <span className="text-xs font-mono text-muted">Available for opportunities</span>
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} className="text-5xl sm:text-7xl font-bold leading-tight mb-4">
          Hi, I'm{' '}
          <span className="gradient-text">Faisal Iqbal</span>
        </motion.h1>

        <motion.div {...fadeUp(0.2)} className="text-2xl sm:text-3xl font-semibold text-slate-400 mb-6 h-10 flex items-center gap-1">
          <span className="text-white">{displayed}</span>
          <span className="w-0.5 h-7 bg-accent animate-blink" />
        </motion.div>

        <motion.p {...fadeUp(0.3)} className="text-slate-400 text-lg max-w-xl leading-relaxed mb-10">
          I craft fast, scalable web apps with clean code and thoughtful UX —
          from REST APIs to polished React frontends.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 mb-12">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary flex items-center gap-2"
          >
            View Projects <FiArrowRight />
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost"
          >
            Get In Touch
          </button>
        </motion.div>

        <motion.div {...fadeUp(0.5)} className="flex items-center gap-4">
          {[
            { icon: <FiGithub size={20} />, href: 'https://github.com', label: 'GitHub' },
            { icon: <FiLinkedin size={20} />, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: <FiMail size={20} />, href: 'mailto:alex@example.com', label: 'Email' },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex items-center gap-2 text-muted hover:text-accent transition-colors p-2 rounded-lg hover:bg-surface"
            >
              {icon}
              <span className="text-sm font-mono hidden sm:inline">{label}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
