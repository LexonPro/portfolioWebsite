import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCode, FiGithub, FiLinkedin } from 'react-icons/fi';
import { PROFILE } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1];

const LEDGER_ROWS = [
  { label: 'Availability', value: 'Internships', active: true },
  { label: 'Degree', value: 'B.Tech Data Science' },
  { label: 'Institution', value: 'GL Bajaj, 2028' },
  { label: 'Location', value: PROFILE.location },
  { label: 'Primary stack', value: 'Python, C++, SQL, React' },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-bg-primary border-b border-border pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-sm text-accent mb-5">
              {PROFILE.name} — {PROFILE.roleSummary}
            </p>

            <h1 className="text-display font-medium text-ink-primary max-w-[18ch] mb-6">
              {PROFILE.headline}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[54ch] mb-8">
              Undergraduate developer building testable backend APIs, machine learning
              pipelines and web applications while practicing algorithms in C++.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a href="#projects" className="btn-primary">
                <span>View projects</span>
                <FiArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-ink-secondary">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink-primary transition-colors duration-150"
              >
                <FiGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink-primary transition-colors duration-150"
              >
                <FiLinkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ink-primary transition-colors duration-150"
              >
                <FiCode size={16} aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          <motion.aside
            aria-label="Developer summary"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
            className="lg:col-span-4 border-t border-border pt-6"
          >
            <dl className="divide-y divide-border-subtle">
              {LEDGER_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-xs font-mono text-ink-muted shrink-0">{row.label}</dt>
                  <dd className="text-sm text-ink-primary text-right inline-flex items-center gap-2 tabular-figures">
                    {row.active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Hero;
