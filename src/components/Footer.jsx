import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiCode } from 'react-icons/fi';

const LINKS = [
  { icon: <FiGithub size={18} />, href: 'https://github.com/faisal07374?tab=repositories', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: 'www.linkedin.com/in/faisal-iqbal-dev', label: 'LinkedIn' },
  { icon: <FiMail size={18} />, href: 'faisaldeveloper0@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-sm text-muted">
          <FiCode className="text-accent" />
          <span>Built with React · Node.js · MongoDB</span>
        </div>

        <p className="text-xs font-mono text-muted/50">
          © {new Date().getFullYear()} Faisal Developer
        </p>

        <div className="flex items-center gap-3">
          {LINKS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="text-muted hover:text-accent transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
