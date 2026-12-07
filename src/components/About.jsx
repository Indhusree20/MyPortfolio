import {
  Award,
  Brain,
  Calendar,
  Code2,
  Download,
  GraduationCap,
  Lightbulb,
  MapPin,
  School,
} from 'lucide-react';
import { useLenisScroll } from '../context/LenisContext';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, RevealCard } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const HIGHLIGHT_ICONS = {
  Degree: GraduationCap,
  Institution: School,
  CGPA: Award,
  Graduation: Calendar,
  Location: MapPin,
};

const PILLAR_ICONS = [Brain, Code2, Lightbulb];

export default function About({ onDownloadResume, isCheckingResume }) {
  const { scrollToSection } = useLenisScroll();
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 text-[#ECF7F8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#0A7075]/18 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Driven by Curiosity,"
          highlight="Engineering & AI"
          subtitle="Pre-final year Artificial Intelligence & Data Science undergraduate combining full-stack development with practical machine learning."
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Introduction + Quick Info Cards */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal className="glass-navy animated-border-card rounded-3xl p-7 sm:p-9">
              <p className="text-base sm:text-lg leading-relaxed text-[#D8EFF4]/90">
                {PERSONAL_INFO.introduction}
              </p>

              <div className="mt-7 pt-6 border-t border-[#274D60]/60 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  disabled={isCheckingResume}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold text-[#031716] bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] hover:from-[#6BA3BE] hover:to-[#0C969C] shadow-md shadow-[#031716]/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#ECF7F8] bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.12] hover:border-white/[0.2] transition-colors"
                >
                  Let&apos;s Collaborate
                </a>
              </div>
            </Reveal>

            {/* Key Fact Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {PERSONAL_INFO.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[item.label] || GraduationCap;
                return (
                  <RevealCard key={item.label} index={idx} staggerMs={60}>
                    <div className="h-full rounded-2xl glass-navy p-4 hover:border-[#0C969C]/60 transition-all duration-200">
                      <div className="w-8 h-8 rounded-lg bg-[#274D60]/70 border border-[#0A7075] text-[#6BA3BE] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9EC3D2]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#ECF7F8]">{item.value}</p>
                    </div>
                  </RevealCard>
                );
              })}
            </div>
          </div>

          {/* Career-Oriented Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {PERSONAL_INFO.focusPillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <RevealCard key={pillar.title} index={idx} staggerMs={60}>
                  <div className="group rounded-2xl glass-navy p-6 hover:border-[#0C969C]/60 transition-all duration-200">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#0A7075]/60 to-[#274D60]/80 border border-[#0A7075] flex items-center justify-center text-[#0C969C] group-hover:text-[#6BA3BE] group-hover:scale-105 transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#ECF7F8]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9EC3D2]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
