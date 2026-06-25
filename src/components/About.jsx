import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiBriefcase, FiCoffee } from 'react-icons/fi';

const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '05+', label: 'Projects Shipped' },
  { value: '03+', label: 'Happy Clients' },
];

const info = [
  { icon: <FiMapPin size={15} />, text: 'Okara, Punjab' },
  { icon: <FiBriefcase size={15} />, text: 'Open to full-time & freelance' },
  { icon: <FiCoffee size={15} />, text: 'Fueled by coffee ☕' },
];

export default function About() {
  return (
    <section id="about" className="py-28 max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono text-accent tracking-widest uppercase mb-3">About Me</p>
          <h2 className="text-4xl font-bold mb-6">
            Turning ideas into{' '}
            <span className="gradient-text">real products</span>
          </h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            I'm a full-stack developer with experience building production apps on the MERN stack.
            I enjoy working where clean engineering meets thoughtful design.
          </p>
          <p className="text-slate-400 leading-relaxed mb-8">
            Outside of code I contribute to open source, read about distributed systems, and
            obsess over a perfect espresso pull.
          </p>

          <div className="flex flex-col gap-2 mb-8">
            {info.map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-muted">
                <span className="text-accent">{icon}</span> {text}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold gradient-text">{value}</p>
                <p className="text-xs text-muted mt-1 font-mono">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Code card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="card overflow-hidden shadow-2xl shadow-black/40">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-border/40 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs font-mono text-muted">about.js</span>
            </div>
            <pre className="text-sm font-mono text-slate-300 p-6 leading-relaxed overflow-auto">
{`const developer = {
  name: "Faisal Iqbal",
  location: "Lahore, Punjab",
  role: "Full Stack Developer",
  stack: [
    "MongoDB",
    "Express.js",
    "React",
    "Node.js",
  ],
  available: true,
  coffee: "Yes, always ☕",
};`}
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
