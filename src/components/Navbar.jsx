import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLenisScroll } from '../context/LenisContext';
import { NAVIGATION_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollToSection } = useLenisScroll();

  const sectionIds = useMemo(() => NAVIGATION_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#031716]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.65)]'
          : 'py-4 bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        {/* Minimal Left Lockup: IM Monogram + Indhusree M */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#032F30] border border-white/[0.12] text-xs font-mono font-semibold tracking-tight text-[#ECF7F8] group-hover:border-teal-400/50 group-hover:text-teal-300 transition-colors">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-[#ECF7F8] group-hover:text-white transition-colors">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Consolidated 6 High-Signal Center Links inside Subtle Frosted Glass Pill */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.08] px-1.5 py-1">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 block ${
                    isActive
                      ? 'text-[#ECF7F8]'
                      : 'text-slate-400 hover:text-[#ECF7F8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.1] -z-10"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Crisp High-Contrast Connect Pill + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-[13px] font-semibold bg-[#14b8a6] hover:bg-[#2dd4bf] text-[#042f2e] transition-all duration-200 hover:-translate-y-[1px]"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.1] text-[#ECF7F8] hover:border-white/25 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-4 mt-2 rounded-2xl glass-navy border border-white/[0.08] p-3.5 shadow-2xl"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.09] text-[#ECF7F8] border border-white/[0.1]'
                          : 'text-slate-400 hover:text-[#ECF7F8] hover:bg-white/[0.04]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
