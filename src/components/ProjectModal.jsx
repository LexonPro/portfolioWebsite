import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi';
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

const ProjectModal = ({ project, onClose }) => {
  const closeButtonRef = useRef(null);
  const safeGithub = sanitizeExternalUrl(project.githubUrl);
  const safeDemo = sanitizeExternalUrl(project.demoUrl);
  const dotClass = STATUS_DOT[project.statusTone] || STATUS_DOT.pending;
  const textTone = STATUS_TEXT[project.statusTone] || STATUS_TEXT.pending;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: EASE }}
      className="fixed inset-0 z-[70] bg-[#08090A]/85 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-bg-secondary border border-border rounded-panel"
      >
        <div className="sticky top-0 z-10 bg-bg-secondary border-b border-border px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            {project.flagship && <span className="text-ink-primary">Flagship</span>}
            <span className="inline-flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} aria-hidden="true" />
              <span className={textTone}>{project.status}</span>
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-control border border-border bg-bg-elevated text-ink-secondary hover:text-ink-primary hover:border-border-strong transition-colors duration-150"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="aspect-[16/7] border-b border-border">
          <ProjectVisual visualKey={project.visualKey} />
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-medium text-ink-primary tracking-[-0.02em]">
              {project.title}
            </h2>
            <p className="text-sm text-ink-secondary mt-1.5">{project.subtitle}</p>
          </div>

          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="px-2.5 py-1 rounded bg-bg-elevated border border-border-subtle font-mono text-xs text-ink-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="space-y-6 text-sm text-ink-secondary leading-relaxed border-t border-border pt-6">
            <section>
              <h3 className="font-mono text-xs text-ink-muted mb-2">Problem statement</h3>
              <p className="text-ink-primary/90">{project.problem}</p>
            </section>

            <section>
              <h3 className="font-mono text-xs text-ink-muted mb-2">Technical architecture</h3>
              <p>{project.architecture}</p>
            </section>

            {project.implementedFeatures?.length > 0 && (
              <section>
                <h3 className="font-mono text-xs text-accent mb-2">Implemented features</h3>
                <ul className="space-y-1.5 list-disc list-inside">
                  {project.implementedFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.plannedFeatures?.length > 0 && (
              <section>
                <h3 className="font-mono text-xs text-tone-progress mb-2">In progress and planned</h3>
                <ul className="space-y-1.5 list-disc list-inside text-ink-muted">
                  {project.plannedFeatures.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-border-subtle">
              <section className="pt-4">
                <h3 className="font-mono text-xs text-ink-muted mb-2">Challenges</h3>
                <p>{project.challenges}</p>
              </section>
              <section className="pt-4">
                <h3 className="font-mono text-xs text-ink-muted mb-2">Technical decisions</h3>
                <p>{project.technicalDecisions}</p>
              </section>
            </div>

            <section className="pt-2 border-t border-border-subtle">
              <h3 className="font-mono text-xs text-ink-muted mt-4 mb-2">Current outcome</h3>
              <p>{project.results}</p>
            </section>

            {project.futureImprovements?.length > 0 && (
              <section>
                <h3 className="font-mono text-xs text-ink-muted mb-2">Future improvements</h3>
                <ul className="space-y-1 list-disc list-inside text-ink-muted">
                  {project.futureImprovements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center gap-3">
            {safeGithub ? (
              <a
                href={safeGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FiGithub size={16} aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className="h-11 px-4 inline-flex items-center rounded-control bg-bg-elevated border border-border text-ink-muted font-mono text-xs">
                Repository link pending confirmation
              </span>
            )}
            {safeDemo && (
              <a
                href={safeDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>Open live demo</span>
                <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
