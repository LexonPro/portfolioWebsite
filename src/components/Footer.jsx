import React from 'react';
import { FiCode, FiGithub, FiLinkedin } from 'react-icons/fi';
import { NAV_ITEMS, PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="bg-bg-primary border-t border-border">
      <div className="container-shell py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className="text-sm font-medium text-ink-primary hover:text-accent transition-colors duration-150"
          >
            {PROFILE.name}
          </a>
          <p className="text-xs text-ink-muted mt-1 tabular-figures">
            &copy; {CURRENT_YEAR} {PROFILE.name}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-secondary"
        >
          {NAV_ITEMS.filter((item) => item.id !== 'home').map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="hover:text-ink-primary transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#achievements"
            className="hover:text-ink-primary transition-colors duration-150"
          >
            Achievements
          </a>
        </nav>

        <div className="flex items-center gap-5 text-ink-muted">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hover:text-ink-primary transition-colors duration-150"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hover:text-ink-primary transition-colors duration-150"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="hover:text-ink-primary transition-colors duration-150"
          >
            <FiCode size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
