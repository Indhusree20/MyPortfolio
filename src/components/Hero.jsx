import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { useLenisScroll } from '../context/LenisContext';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function Hero({ onDownloadResume, isCheckingResume }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useLenisScroll();
  const [portraitSrc, setPortraitSrc] = useState(PERSONAL_INFO.profileImage);

  const githubUrl = CODING_PROFILES.find((p) => p.id === 'github')?.url;
  const linkedinUrl = CODING_PROFILES.find((p) => p.id === 'linkedin')?.url;
  const leetcodeUrl = CODING_PROFILES.find((p) => p.id === 'leetcode')?.url;
  const codechefUrl = CODING_PROFILES.find((p) => p.id === 'codechef')?.url;

  const socialLinks = [
    { label: 'GitHub', href: githubUrl, icon: FaGithub },
    { label: 'LinkedIn', href: linkedinUrl, icon: FaLinkedinIn },
    { label: 'LeetCode', href: leetcodeUrl, icon: SiLeetcode },
    { label: 'CodeChef', href: codechefUrl, icon: SiCodechef },
    { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, icon: Mail, isMail: true },
  ];

  const handlePortraitError = () => {
    if (
      PERSONAL_INFO.profileFallbackImage &&
      portraitSrc !== PERSONAL_INFO.profileFallbackImage
    ) {
      setPortraitSrc(PERSONAL_INFO.profileFallbackImage);
    } else {
      setPortraitSrc('');
    }
  };

  const stagger = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1rem)] flex items-center bg-oceanic-atmosphere overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Ultra-subtle top-down radial light source */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[56rem] h-[24rem] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(13, 148, 136, 0.14) 0%, rgba(13, 148, 136, 0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Staggered 100ms Editorial Mount Sequence */}
          <div className="lg:col-span-7 text-left">
            {/* 0ms: Understated Status Indicator */}
            <motion.div
              {...stagger(0)}
              className="inline-flex items-center gap-2.5 text-[13px] font-medium text-slate-400 mb-6"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#10b981] shrink-0"
              />
              <span>B.Tech AI &amp; Data Science &apos;28 · Open to Internships</span>
            </motion.div>

            {/* 100ms: Eyebrow + Name Dominance */}
            <motion.div {...stagger(0.1)}>
              <p className="text-sm text-slate-400 font-medium mb-2">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-[-0.03em] text-[#ECF7F8] leading-[1.06]">
                {PERSONAL_INFO.name}
              </h1>
            </motion.div>

            {/* 200ms: Static Role Line + Sharp Engineering Bio */}
            <motion.div {...stagger(0.2)}>
              <p className="mt-4 text-lg sm:text-xl font-medium text-[#5eead4] tracking-[-0.01em]">
                AI &amp; Data Science Engineer · Full-Stack Developer
              </p>

              <p className="mt-5 text-base sm:text-[17px] text-slate-300/90 max-w-xl leading-relaxed">
                {PERSONAL_INFO.heroTagline}
              </p>
            </motion.div>

            {/* 300ms: Primary CTAs + Subtle Social Bar */}
            <motion.div {...stagger(0.3)}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#14b8a6] hover:bg-[#2dd4bf] text-[#042f2e] transition-all duration-200 hover:-translate-y-[1px] cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  disabled={isCheckingResume}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-[#ECF7F8] bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.12] hover:border-white/[0.2] transition-all duration-200 hover:-translate-y-[1px] cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4 text-[#5eead4]" />
                  <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.isMail ? undefined : '_blank'}
                        rel={item.isMail ? undefined : 'noopener noreferrer'}
                        aria-label={item.label}
                        title={item.label}
                        className="w-9 h-9 rounded-lg text-slate-400 hover:text-[#5eead4] hover:bg-white/[0.05] opacity-85 hover:opacity-100 flex items-center justify-center transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>

                <div className="text-xs font-mono text-slate-400 tracking-tight">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Seamless Cutout Portrait (400ms Stagger) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: EDITORIAL_EASE }}
            className="relative lg:col-span-5 flex justify-center lg:justify-end"
          >
            {portraitSrc ? (
              <div className="relative w-full max-w-[26rem] flex items-end justify-center select-none">
                {/* Diffused Radial Ambient Glow behind subject shoulders (#0d9488 at 14% opacity) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[18%] h-[74%] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(13, 148, 136, 0.15) 0%, rgba(13, 148, 136, 0.06) 46%, rgba(13, 148, 136, 0) 74%)',
                  }}
                />

                <img
                  src={portraitSrc}
                  alt="Indhusree M"
                  onError={handlePortraitError}
                  className="relative z-10 w-full max-w-[24.5rem] h-auto object-contain object-top portrait-bottom-mask"
                />
              </div>
            ) : (
              <div className="w-full max-w-[22rem] rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 text-left">
                <p className="font-mono text-xs text-slate-400">engineer.profile</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#ECF7F8]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="mt-1 text-sm text-[#5eead4]">
                  B.Tech AI &amp; Data Science · Class of 2028
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
