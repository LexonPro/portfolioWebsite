import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { NAV_ITEMS, PROFILE } from '../data/profile';

const EASE = [0.22, 1, 0.36, 1];

const Navbar = () => {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [...NAV_ITEMS.map((item) => item.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-16 transition-colors duration-150 ease-brand ${
        scrolled || menuOpen
          ? 'bg-bg-primary border-b border-border'
          : 'bg-bg-primary/95 border-b border-border-subtle'
      }`}
    >
      <div className="container-shell h-full flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2.5 text-ink-primary font-medium text-[15px] tracking-[-0.01em] hover:text-accent transition-colors duration-150"
          aria-label={`${PROFILE.name} — Back to top`}
        >
          <span
            className="w-2 h-2 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center h-full gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative h-full px-3 inline-flex items-center text-sm font-normal transition-colors duration-150 ${
                  isActive
                    ? 'text-ink-primary'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-rule"
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-accent"
                    transition={{ duration: 0.2, ease: EASE }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-control border border-border bg-bg-secondary text-ink-primary hover:border-border-strong transition-colors duration-150"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="md:hidden bg-bg-secondary border-b border-border"
          >
            <div className="container-shell py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`h-10 px-3 flex items-center justify-between rounded-control text-sm transition-colors duration-150 ${
                      isActive
                        ? 'bg-bg-elevated text-ink-primary font-medium'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-elevated/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
