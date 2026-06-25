import React from 'react';
import { motion } from 'framer-motion';
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript,
  SiTypescript, SiTailwindcss, SiRedux, SiDocker, SiGit,
  SiPostgresql, SiRedis, SiGraphql, SiFirebase, SiVite, SiShadcnui, SiDaisyui, SiRender, SiNetlify, SiCloudinary, SiPostman,
} from 'react-icons/si';
import { FiCloud } from 'react-icons/fi';

const SKILLS = [
  { name: 'MongoDB', icon: <SiMongodb />, color: 'text-emerald-400' },
  { name: 'Express', icon: <SiExpress />, color: 'text-slate-300' },
  { name: 'React', icon: <SiReact />, color: 'text-cyan-400' },
  { name: 'Node.js', icon: <SiNodedotjs />, color: 'text-green-400' },
  { name: 'Vite', icon: <SiVite />, color: 'text-violet-400' },
  { name: 'JavaScript', icon: <SiJavascript />, color: 'text-yellow-400' },
  { name: 'Redux', icon: <SiRedux />, color: 'text-purple-400' },
  { name: 'Tailwind', icon: <SiTailwindcss />, color: 'text-sky-400' },
  { name: 'Shadcn Ui', icon: <SiShadcnui />, color: 'text-zinc-400' },
  { name: 'Daisy UI', icon: <SiDaisyui />, color: 'text-violet-500' },
  { name: 'Firebase', icon: <SiFirebase />, color: 'text-amber-400' },
  { name: 'Git', icon: <SiGit />, color: 'text-orange-500' },
  { name: 'Postman', icon: <SiPostman />, color: 'text-orange-500' },
  { name: 'Render', icon: <SiRender />, color: 'text-zinc-400' },
  { name: 'Netlify', icon: <SiNetlify />, color: 'text-teal-500' },
  { name: 'Cloudinary', icon: <SiCloudinary />, color: 'text-blue-500' },
  // { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-400' },
  // { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-blue-300' },
  // { name: 'Redis', icon: <SiRedis />, color: 'text-red-400' },
  // { name: 'GraphQL', icon: <SiGraphql />, color: 'text-pink-400' },
  // { name: 'Docker', icon: <SiDocker />, color: 'text-blue-500' },
  // { name: 'AWS', icon: <FiCloud />, color: 'text-orange-400' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-xs font-mono text-accent tracking-widest uppercase mb-3">Skills</p>
          <h2 className="text-4xl font-bold mb-4">
            My <span className="gradient-text">technical toolkit</span>
          </h2>
          <p className="text-slate-400 max-w-lg">
            Technologies I work with daily to build production-ready applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SKILLS.map(({ name, icon, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="card p-4 flex flex-col items-center gap-2 cursor-default hover:border-accent/50 transition-all"
            >
              <span className={`text-2xl ${color}`}>{icon}</span>
              <span className="text-xs font-mono text-muted text-center">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}