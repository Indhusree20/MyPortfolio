import { Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiCodechef, SiLeetcode } from 'react-icons/si';
import { useLenisScroll } from '../context/LenisContext';
import { CODING_PROFILES, NAVIGATION_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ onDownloadResume, isCheckingResume }) {
  const year = new Date().getFullYear();
  const { scrollToSection } = useLenisScroll();

  const githubUrl = CODING_PROFILES.find((p) => p.id === 'github')?.url;
  const linkedinUrl = CODING_PROFILES.find((p) => p.id === 'linkedin')?.url;
  const leetcodeUrl = CODING_PROFILES.find((p) => p.id === 'leetcode')?.url;
  const codechefUrl = CODING_PROFILES.find((p) => p.id === 'codechef')?.url;

  const socials = [
    { label: 'GitHub', href: githubUrl, icon: FaGithub },
    { label: 'LinkedIn', href: linkedinUrl, icon: FaLinkedinIn },
    { label: 'LeetCode', href: leetcodeUrl, icon: SiLeetcode },
    { label: 'CodeChef', href: codechefUrl, icon: SiCodechef },
  ];

  return (
    <footer className="bg-oceanic-section border-t border-[#274D60]/45 text-[#9EC3D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-[#274D60]/60">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0A7075] via-[#0C969C] to-[#6BA3BE] p-[1.5px]">
                <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#031716] text-xs font-bold text-[#ECF7F8]">
                  {PERSONAL_INFO.initials}
                </span>
              </span>
              <span className="font-display text-lg font-bold text-[#ECF7F8]">
                {PERSONAL_INFO.name}
              </span>
            </div>

            <p className="text-sm leading-relaxed max-w-md">
              {PERSONAL_INFO.heroTagline}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={onDownloadResume}
                disabled={isCheckingResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#ECF7F8] bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] hover:border-[#0C969C] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5 text-[#0C969C]" />
                <span>{isCheckingResume ? 'Checking...' : 'Download Resume'}</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#ECF7F8] mb-4">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="hover:text-[#6BA3BE] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Email & Socials */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#ECF7F8]">
              Connect
            </h3>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 text-sm text-[#D8EFF4]/90 hover:text-[#6BA3BE] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#0C969C] shrink-0" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2.5 pt-1">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl bg-[#032F30] border border-[#274D60] hover:border-[#0C969C] text-[#9EC3D2] hover:text-[#ECF7F8] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="text-[#9EC3D2]/80">{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
