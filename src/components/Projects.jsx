import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar } from 'react-icons/fi';

const PROJECTS = [
  {
    title: 'POS System',
    desc: 'Full-featured Point of Sale system with inventory management, sales tracking, receipt generation, and real-time dashboard analytics.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux'],
    github: 'https://github.com/faisal07374/POS_System_Frontend.git',
    live: null,
    featured: true,
    category: 'fullstack',
  },
  {
    title: 'Travel Agency',
    desc: 'Modern travel agency website with destination showcases, tour packages, booking UI, and smooth scroll animations.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/faisal07374/Travel_Agency.git',
    live: 'https://travelagency-0.netlify.app/',
    featured: true,
    category: 'frontend',
  },
  {
    title: 'Trading Agency',
    desc: 'Professional trading agency landing page with live market tickers, service sections, and responsive layout.',
    tags: ['React', 'Tailwind', 'Chart.js'],
    github: 'https://github.com/faisal07374/Trading_Agency.git',
    live: 'https://tradingagency-0.netlify.app/',
    featured: false,
    category: 'frontend',
  },
  {
    title: 'Furniture & Interior Design',
    desc: 'Elegant furniture and interior design webpage with product gallery, category filters, and a clean minimal aesthetic.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/faisal07374/Furniture.git',
    live: 'https://furnituresite-0.netlify.app/',
    featured: false,
    category: 'frontend',
  },
  {
    title: 'Restaurant Backend',
    desc: 'REST API for a restaurant system covering menu management, order processing, table reservations, and role-based auth.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/faisal07374/Resturant_Page.git',
    live: null,
    featured: false,
    category: 'backend',
  },
  {
    title: 'POS Backend',
    desc: 'Scalable backend for a Point of Sale system with product inventory, billing, sales reports, and multi-user support.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/faisal07374/POS_System_Frontend.git',
    live: null,
    featured: false,
    category: 'backend',
  },
];

const FILTERS = ['all', 'fullstack', 'frontend', 'backend'];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-28 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="text-xs font-mono text-accent tracking-widest uppercase mb-3">Projects</p>
        <h2 className="text-4xl font-bold mb-4">
          Things I&apos;ve{' '}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            built
          </span>
        </h2>
        <p className="text-slate-400 max-w-lg">
          Personal and client work — all source code on GitHub.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{ textTransform: 'capitalize' }}
            className={
              filter === f
                ? 'px-4 py-1.5 rounded-full text-sm font-mono bg-accent text-white transition-all'
                : 'px-4 py-1.5 rounded-full text-sm font-mono bg-surface border border-border text-muted hover:border-accent hover:text-white transition-all'
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className={
                project.featured
                  ? 'bg-surface border border-accent/30 rounded-2xl p-6 flex flex-col gap-3 relative hover:border-accent/60 transition-colors'
                  : 'bg-surface border border-border rounded-2xl p-6 flex flex-col gap-3 relative hover:border-accent/60 transition-colors'
              }
            >
              {project.featured && (
                <span className="absolute top-4 right-4 flex items-center gap-1 text-[10px] font-mono text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full">
                  <FiStar size={10} /> Featured
                </span>
              )}

              <h3 className="text-lg font-semibold text-white pr-16">{project.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed flex-1">{project.desc}</p>

              <div className="flex flex-wrap gap-1.5 mt-1">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-muted bg-bg border border-border px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-2 pt-3 border-t border-border">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors"
                >
                  <FiGithub size={14} /> GitHub
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-accent hover:text-pink-400 transition-colors"
                  >
                    <FiExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}