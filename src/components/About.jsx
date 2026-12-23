import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1];

const About = () => {
  return (
    <section id="about" className="section-band bg-bg-secondary border-b border-border">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-3">01 · About</p>
            <h2 className="section-title mb-6">
              Focused on systems that hold up under real inputs
            </h2>
            <p className="text-base text-ink-primary leading-relaxed mb-4">
              {PROFILE.aboutLead}
            </p>
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-4 last:mb-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-7 border-t border-border divide-y divide-border">
            {PROFILE.focusAreas.map((area, index) => (
              <motion.div
                key={area.label}
                initial={{ y: 8 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: EASE }}
                className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 font-mono text-xs text-accent tabular-figures">
                  0{index + 1}
                </span>
                <h3 className="sm:col-span-4 text-base font-medium text-ink-primary">
                  {area.label}
                </h3>
                <p className="sm:col-span-7 text-sm text-ink-secondary leading-relaxed">
                  {area.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
