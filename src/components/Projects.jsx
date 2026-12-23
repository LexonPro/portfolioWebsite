import React, { Suspense, lazy, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FiGithub } from 'react-icons/fi';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
} from '../data/projects';
import { PROFILE } from '../data/profile';
import ProjectCard from './ProjectCard';

const ProjectModal = lazy(() => import('./ProjectModal'));

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);

  const handleOpenDetails = (project, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setSelectedProject(project);
  };

  const handleCloseDetails = () => {
    setSelectedProject(null);
    if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const matchesFilter = (project) =>
    activeFilter === 'all' || project.category === activeFilter;

  const visibleFeatured = FEATURED_PROJECTS.filter(matchesFilter);
  const visibleAdditional = ADDITIONAL_PROJECTS.filter(matchesFilter);
  const isUnfiltered = activeFilter === 'all';

  return (
    <section id="projects" className="section-band bg-bg-secondary border-b border-border">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="section-kicker mb-3">03 · Projects</p>
            <h2 className="section-title mb-3">Selected work</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Verified descriptions drawn from repository code and documentation. Unfinished
              work is marked{' '}
              <span className="text-tone-progress">In progress</span>.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1 border-b border-border"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'text-ink-primary'
                      : 'text-ink-muted hover:text-ink-secondary'
                  }`}
                >
                  {filter.label}
                  {isSelected && (
                    <span className="absolute inset-x-2 bottom-0 h-[2px] bg-accent" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial priority showcase when unfiltered */}
        {isUnfiltered ? (
          <div className="space-y-6 mb-16">
            {/* 1. Circular Match — flagship split */}
            {FEATURED_PROJECTS[0] && (
              <ProjectCard
                project={FEATURED_PROJECTS[0]}
                onOpenDetails={handleOpenDetails}
                index={0}
                variant="split"
              />
            )}

            {/* 2 & 3. CropIQ (7 cols) + DataRace In Progress (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {FEATURED_PROJECTS[1] && (
                <ProjectCard
                  project={FEATURED_PROJECTS[1]}
                  onOpenDetails={handleOpenDetails}
                  index={1}
                  variant="stacked"
                  className="lg:col-span-7"
                />
              )}
              {FEATURED_PROJECTS[2] && (
                <ProjectCard
                  project={FEATURED_PROJECTS[2]}
                  onOpenDetails={handleOpenDetails}
                  index={2}
                  variant="stacked"
                  className="lg:col-span-5"
                />
              )}
            </div>

            {/* 4. Career Compass — reversed split */}
            {FEATURED_PROJECTS[3] && (
              <ProjectCard
                project={FEATURED_PROJECTS[3]}
                onOpenDetails={handleOpenDetails}
                index={3}
                variant="split-reverse"
              />
            )}
          </div>
        ) : (
          visibleFeatured.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
              {visibleFeatured.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenDetails={handleOpenDetails}
                  index={index}
                  variant="stacked"
                />
              ))}
            </div>
          )
        )}

        {/* Secondary shipped work as clean hairline ledger rows */}
        {visibleAdditional.length > 0 && (
          <div className="pt-8 border-t border-border">
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <h3 className="text-base font-medium text-ink-primary">
                More shipped projects
              </h3>
              <span className="font-mono text-xs text-ink-muted tabular-figures">
                {visibleAdditional.length} {visibleAdditional.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>
            <div className="divide-y divide-border">
              {visibleAdditional.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenDetails={handleOpenDetails}
                  index={index}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-border flex justify-start">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FiGithub size={16} aria-hidden="true" />
            <span>View all repositories on GitHub</span>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectModal project={selectedProject} onClose={handleCloseDetails} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
