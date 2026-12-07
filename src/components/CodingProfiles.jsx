import { ArrowUpRight, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { CODING_PROFILES } from '../data/portfolioData';
import { RevealCard } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const PLATFORM_ICON_MAP = {
  github: { Icon: FaGithub, color: 'text-[#ECF7F8]' },
  linkedin: { Icon: FaLinkedinIn, color: 'text-[#6BA3BE]' },
  leetcode: { Icon: SiLeetcode, color: 'text-[#0C969C]' },
  codechef: { Icon: SiCodechef, color: 'text-[#6BA3BE]' },
  codolio: { Icon: Code2, color: 'text-[#0C969C]' },
};

export default function CodingProfiles() {
  return (
    <section
      id="profiles"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Developer Ecosystem"
          title="Coding"
          highlight="Profiles"
          subtitle="Connect across source repositories, competitive programming platforms, and professional networks."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CODING_PROFILES.map((profile, idx) => {
            const entry = PLATFORM_ICON_MAP[profile.iconKey] || {
              Icon: Code2,
              color: 'text-[#0C969C]',
            };
            const PlatformIcon = entry.Icon;

            return (
              <RevealCard key={profile.id} index={idx} staggerMs={60}>
                <article className="group h-full glass-navy rounded-3xl p-5 flex flex-col justify-between hover:border-[#0C969C]/70 hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${profile.accent} border border-[#0A7075] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}
                    >
                      <PlatformIcon className={`w-5 h-5 ${entry.color}`} aria-hidden="true" />
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#ECF7F8]">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-[#0C969C] mt-0.5">{profile.handle}</p>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9EC3D2]">
                      {profile.description}
                    </p>

                    {profile.highlights && profile.highlights.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {profile.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#032F30] text-[#D8EFF4] border border-[#274D60]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-[#ECF7F8] group-hover:text-[#031716] bg-[#032F30] group-hover:bg-gradient-to-r group-hover:from-[#0C969C] group-hover:to-[#6BA3BE] border border-[#0A7075] group-hover:border-transparent transition-all"
                  >
                    <span>Visit Profile</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </article>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
