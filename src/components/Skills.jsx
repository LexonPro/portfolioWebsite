import React from 'react';
import { motion } from 'framer-motion';
import {
  FiCpu,
  FiDatabase,
  FiLayout,
  FiServer,
  FiTerminal,
  FiTool,
} from 'react-icons/fi';
import { SKILL_CATEGORIES } from '../data/skills';

const EASE = [0.22, 1, 0.36, 1];

const CATEGORY_ICONS = {
  languages: FiTerminal,
  frontend: FiLayout,
  backend: FiServer,
  databases: FiDatabase,
  ml: FiCpu,
  tools: FiTool,
};

const Skills = () => {
  return (
    <section id="skills" className="section-band bg-bg-primary border-b border-border">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="section-kicker mb-3">02 · Skills</p>
            <h2 className="section-title">Technical stack</h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
            Grouped from verified public repositories and coursework. No percentage bars or
            self-assigned proficiency scores.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || FiTerminal;
            return (
              <motion.div
                key={category.id}
                initial={{ y: 8 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: index * 0.03, ease: EASE }}
                className="border-t border-border pt-5"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon size={16} className="text-ink-muted shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-medium text-ink-primary">{category.title}</h3>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed mb-4">
                  {category.description}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px] text-ink-secondary">
                  {category.items.map((skill) => (
                    <li key={skill} className="leading-relaxed">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
