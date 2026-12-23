import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { EXPERIENCE_GROUPS } from '../data/experience';
import { sanitizeExternalUrl } from '../utils/security';

const EASE = [0.22, 1, 0.36, 1];

const isSafeHref = (href) => {
  if (!href) return null;
  if (href.startsWith('/certificates/')) return href;
  return sanitizeExternalUrl(href);
};

const Experience = () => {
  return (
    <section id="experience" className="section-band bg-bg-primary border-b border-border">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="section-kicker mb-3">04 · Experience</p>
            <h2 className="section-title">Education and practical work</h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
            Freelance client work, coursework, virtual job simulations, hackathons and
            independent projects are listed separately for accuracy.
          </p>
        </div>

        <div className="border-t border-border divide-y divide-border">
          {EXPERIENCE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3">
                <h3 className="font-mono text-xs text-accent lg:pt-1">{group.title}</h3>
              </div>

              <div className="lg:col-span-9 divide-y divide-border-subtle">
                {group.items.map((item, idx) => {
                  const safeHref = isSafeHref(item.link);
                  const isExternal = safeHref && /^https?:\/\//.test(safeHref);
                  return (
                    <motion.article
                      key={`${item.title}-${idx}`}
                      initial={{ y: 8 }}
                      whileInView={{ y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="py-6 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-2">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h4 className="text-lg font-medium text-ink-primary">
                            {item.title}
                          </h4>
                          <span className="font-mono text-xs text-ink-muted">
                            {item.badge}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-ink-muted shrink-0 tabular-figures">
                          {item.period}
                        </span>
                      </div>

                      <p className="text-sm text-ink-primary/85 mb-3">{item.organization}</p>

                      <p className="text-sm text-ink-secondary leading-relaxed max-w-[68ch]">
                        {item.description}
                      </p>

                      {item.highlights?.length > 0 && (
                        <ul className="mt-3 space-y-1.5 list-disc list-inside text-sm text-ink-muted">
                          {item.highlights.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                      {safeHref && (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-accent transition-colors duration-150"
                        >
                          <span>{item.linkLabel || (isExternal ? 'View link' : 'Open document')}</span>
                          <FiArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </motion.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
