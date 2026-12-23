import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiChevronRight, FiGithub } from 'react-icons/fi';
import ProjectVisual from './ProjectVisual';
import { sanitizeExternalUrl } from '../utils/security';

const EASE = [0.22, 1, 0.36, 1];

const STATUS_DOT = {
  live: 'bg-accent',
  progress: 'bg-tone-progress',
  pending: 'bg-ink-muted',
};

const STATUS_TEXT = {
  live: 'text-accent',
  progress: 'text-tone-progress',
  pending: 'text-ink-muted',
};

/**
 * Supports asymmetric architectural layouts:
 * - 'split' (image left, copy right)
 * - 'split-reverse' (copy left, image right)
 * - 'stacked' (vertical card for asymmetric 7/5 or 2-col grids)
 * - 'compact' (secondary project row with crisp 16:9 thumbnail)
 */
const ProjectCard = ({
  project,
  onOpenDetails,
  index = 0,
  variant = 'stacked',
  className = '',
}) => {
  const safeGithub = sanitizeExternalUrl(project.githubUrl);
  const safeDemo = sanitizeExternalUrl(project.demoUrl);
  const dotClass = STATUS_DOT[project.statusTone] || STATUS_DOT.pending;
  const textTone = STATUS_TEXT[project.statusTone] || STATUS_TEXT.pending;
  const isSplit = variant === 'split' || variant === 'split-reverse';
  const isCompact = variant === 'compact';

  const visibleTech = project.tech.slice(0, isSplit ? 6 : isCompact ? 4 : 5);
  const extraTechCount = Math.max(0, project.tech.length - visibleTech.length);

  if (isCompact) {
    return (
      <motion.article
        initial={{ y: 8 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.16), ease: EASE }}
        className={`py-6 flex flex-col sm:flex-row gap-5 group ${className}`}
      >
        <div className="w-full sm:w-44 aspect-[16/10] shrink-0 rounded-lg border border-border overflow-hidden">
          <ProjectVisual visualKey={project.visualKey} />
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-1.5">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} aria-hidden="true" />
            <span className={textTone}>{project.status}</span>
          </div>
          <h3 className="text-lg font-medium text-ink-primary tracking-[-0.01em] mb-1">
            {project.title}
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed mb-3">
            {project.summary}
          </p>
          <p className="font-mono text-xs text-ink-muted mb-4">
            {visibleTech.join(' · ')}
            {extraTechCount > 0 ? ` · +${extraTechCount}` : ''}
          </p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-5">
              {safeGithub && (
                <a
                  href={safeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <FiGithub size={15} aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
              {safeDemo && (
                <a
                  href={safeDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors duration-150"
                  aria-label={`Open ${project.title} live demo`}
                >
                  <span>Live demo</span>
                  <FiArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={(event) => onOpenDetails(project, event.currentTarget)}
              className="inline-flex items-center gap-1 text-ink-primary hover:text-accent transition-colors duration-150 font-medium"
            >
              <span>Details</span>
              <FiChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16), ease: EASE }}
      className={`bg-bg-primary border border-border rounded-card overflow-hidden transition-colors duration-150 hover:border-border-strong flex flex-col h-full ${
        isSplit ? 'lg:grid lg:grid-cols-12' : ''
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden ${
          isSplit
            ? `lg:col-span-7 aspect-[16/9] lg:aspect-auto lg:min-h-[300px] border-b lg:border-b-0 border-border ${
                variant === 'split-reverse' ? 'lg:order-2 lg:border-l' : 'lg:border-r'
              }`
            : 'aspect-[16/10] border-b border-border'
        }`}
      >
        <ProjectVisual visualKey={project.visualKey} />
      </div>

      <div
        className={`p-6 flex flex-col flex-1 ${
          isSplit
            ? `lg:col-span-5 lg:p-8 ${variant === 'split-reverse' ? 'lg:order-1' : ''}`
            : ''
        }`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono mb-3">
          {project.flagship && <span className="text-ink-primary">Flagship</span>}
          <span className="inline-flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} aria-hidden="true" />
            <span className={textTone}>{project.status}</span>
          </span>
        </div>

        <h3
          className={`font-medium text-ink-primary tracking-[-0.015em] ${
            isSplit ? 'text-2xl sm:text-[26px] leading-tight' : 'text-xl leading-snug'
          }`}
        >
          {project.title}
        </h3>
        <p className="text-sm text-ink-muted mt-1.5 mb-4">{project.subtitle}</p>
        <p className="text-sm text-ink-secondary leading-relaxed mb-5">{project.summary}</p>

        <ul className="flex flex-wrap gap-2 mb-6">
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="px-2 py-0.5 rounded bg-bg-elevated border border-border-subtle font-mono text-xs text-ink-secondary"
            >
              {tech}
            </li>
          ))}
          {extraTechCount > 0 && (
            <li className="px-2 py-0.5 rounded bg-bg-elevated border border-border-subtle font-mono text-xs text-ink-muted">
              +{extraTechCount}
            </li>
          )}
        </ul>

        <div className="mt-auto pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-5">
            {safeGithub ? (
              <a
                href={safeGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <FiGithub size={15} aria-hidden="true" />
                <span>Code</span>
              </a>
            ) : (
              <span className="font-mono text-xs text-ink-muted">Repo pending</span>
            )}
            {safeDemo && (
              <a
                href={safeDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors duration-150"
                aria-label={`Open ${project.title} live demo`}
              >
                <span>Live demo</span>
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={(event) => onOpenDetails(project, event.currentTarget)}
            className="inline-flex items-center gap-1 text-ink-primary font-medium hover:text-accent transition-colors duration-150"
          >
            <span>Details</span>
            <FiChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
