import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiChevronDown,
  FiFileText,
  FiX,
} from 'react-icons/fi';
import {
  FEATURED_ACHIEVEMENTS,
  MICROSOFT_LEARN_MODULES,
} from '../data/achievements';

const EASE = [0.22, 1, 0.36, 1];

const AchievementPreviewModal = ({ item, onClose }) => {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const encodedFile = item.file ? encodeURI(item.file) : null;
  const encodedPreview = item.previewImage ? encodeURI(item.previewImage) : null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: EASE }}
      className="fixed inset-0 z-[70] bg-[#08090A]/85 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-4xl bg-bg-secondary border border-border rounded-panel overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 id="achievement-modal-title" className="text-base sm:text-lg font-medium text-ink-primary truncate">
              {item.title}
            </h3>
            <p className="text-xs text-ink-muted tabular-figures">
              {item.issuer} · {item.date}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-control border border-border bg-bg-elevated text-ink-secondary hover:text-ink-primary hover:border-border-strong transition-colors duration-150"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="bg-bg-primary flex-1 min-h-[280px] sm:min-h-[420px] flex items-center justify-center overflow-auto">
          {encodedPreview ? (
            <img
              src={encodedPreview}
              alt={`${item.title} issued by ${item.issuer}`}
              className="max-w-full max-h-[65vh] object-contain p-6"
            />
          ) : (
            <iframe
              src={`${encodedFile}#toolbar=0`}
              title={item.title}
              className="w-full h-[65vh] border-0 bg-bg-primary"
            />
          )}
        </div>

        <div className="px-6 py-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-ink-secondary">{item.detail}</p>
          {encodedFile && (
            <a
              href={encodedFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors duration-150"
            >
              <span>Open original</span>
              <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Achievements = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [showMsModules, setShowMsModules] = useState(false);
  const triggerRef = useRef(null);

  const openPreview = (item, el) => {
    triggerRef.current = el || null;
    setSelectedItem(item);
  };

  const closePreview = () => {
    setSelectedItem(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const badgeItems = FEATURED_ACHIEVEMENTS.filter((item) => item.id.startsWith('leetcode'));
  const credentialItems = FEATURED_ACHIEVEMENTS.filter((item) => !item.id.startsWith('leetcode'));

  return (
    <section id="achievements" className="section-band bg-bg-secondary border-b border-border">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="section-kicker mb-3">05 · Achievements</p>
            <h2 className="section-title">Certifications and badges</h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
            Each entry links to its verifiable PDF certificate or badge artifact stored in the
            repository.
          </p>
        </div>

        {/* Coding consistency badges as compact visual pair */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {badgeItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(event) => openPreview(item, event.currentTarget)}
              className="bg-bg-primary border border-border rounded-card p-5 text-left flex items-center gap-5 transition-colors duration-150 hover:border-border-strong group"
            >
              <div className="w-20 h-28 shrink-0 rounded-lg bg-bg-elevated border border-border-subtle overflow-hidden flex items-center justify-center">
                <img
                  src={item.previewImage}
                  alt={item.title}
                  loading="lazy"
                  width="80"
                  height="112"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent mb-1 tabular-figures">
                  {item.category} · {item.date}
                </p>
                <h3 className="text-base font-medium text-ink-primary mb-1 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-secondary leading-relaxed mb-3">
                  {item.detail}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted group-hover:text-accent transition-colors">
                  <span>Inspect badge</span>
                  <FiArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Ruled editorial credential index */}
        <div className="border-t border-border divide-y divide-border">
          {credentialItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(event) => openPreview(item, event.currentTarget)}
              className="w-full py-5 text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline hover:bg-bg-elevated/40 px-2 -mx-2 rounded-md transition-colors duration-150 group"
            >
              <span className="md:col-span-2 font-mono text-xs text-ink-muted tabular-figures">
                {item.date}
              </span>
              <div className="md:col-span-6">
                <span className="inline-flex items-center gap-2 text-base font-medium text-ink-primary group-hover:text-white transition-colors">
                  <FiFileText size={15} className="text-ink-muted shrink-0" aria-hidden="true" />
                  <span>{item.title}</span>
                </span>
                <p className="text-xs text-ink-muted mt-1 md:pl-6">{item.detail}</p>
              </div>
              <span className="md:col-span-2 text-sm text-ink-secondary">
                {item.issuer}
              </span>
              <span className="md:col-span-2 md:text-right inline-flex md:justify-end items-center gap-1 font-mono text-xs text-ink-muted group-hover:text-accent transition-colors">
                <span>{item.category}</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {/* Expandable Microsoft Learn modules matching the same hairline rhythm */}
        <div className="border-t border-b border-border mt-2">
          <button
            type="button"
            onClick={() => setShowMsModules((prev) => !prev)}
            aria-expanded={showMsModules}
            aria-controls="ms-learn-panel"
            className="w-full py-5 flex items-center justify-between gap-4 text-left hover:bg-bg-elevated/40 px-2 -mx-2 rounded-md transition-colors duration-150"
          >
            <div>
              <h3 className="text-sm sm:text-base font-medium text-ink-primary">
                Microsoft Learn AI and Copilot modules ({MICROSOFT_LEARN_MODULES.length})
              </h3>
              <p className="text-xs text-ink-muted mt-0.5 tabular-figures">
                Completed Feb 18–19, 2025
              </p>
            </div>
            <FiChevronDown
              size={18}
              aria-hidden="true"
              className={`text-ink-muted shrink-0 transition-transform duration-200 ease-brand ${
                showMsModules ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showMsModules && (
              <motion.div
                id="ms-learn-panel"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="border-t border-border-subtle pb-2"
              >
                <ul className="divide-y divide-border-subtle">
                  {MICROSOFT_LEARN_MODULES.map((mod) => (
                    <li
                      key={mod.id}
                      className="py-3 px-2 -mx-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <span className="text-ink-secondary">{mod.title}</span>
                      <div className="flex items-center gap-5 shrink-0">
                        <span className="font-mono text-xs text-ink-muted tabular-figures">
                          {mod.date}
                        </span>
                        <a
                          href={encodeURI(mod.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-accent transition-colors duration-150"
                        >
                          <span>PDF</span>
                          <FiArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <AchievementPreviewModal item={selectedItem} onClose={closePreview} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
