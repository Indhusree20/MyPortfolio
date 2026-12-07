import { Award, Calendar, Eye, GraduationCap } from 'lucide-react';
import { FaAws } from 'react-icons/fa';
import { SiCisco, SiCodechef, SiCoursera, SiMongodb } from 'react-icons/si';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { RevealCard } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const ISSUER_META = {
  aws: { Icon: FaAws, color: 'text-[#6BA3BE]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
  mongodb: { Icon: SiMongodb, color: 'text-[#0C969C]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
  cisco: { Icon: SiCisco, color: 'text-[#6BA3BE]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
  codechef: { Icon: SiCodechef, color: 'text-[#0C969C]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
  simplilearn: { Icon: Award, color: 'text-[#6BA3BE]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
  coursera: { Icon: SiCoursera, color: 'text-[#0C969C]', bg: 'bg-[#274D60]/70 border-[#0A7075]' },
};

export default function Certifications({ onPreviewCertificate }) {
  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#0A7075]/18 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified Learning &"
          highlight="Credentials"
          subtitle="Authentic certifications across cloud computing, RAG applications, data analytics, databases, competitive programming, and responsive web development."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert, index) => {
            const meta = ISSUER_META[cert.issuerKey] || {
              Icon: GraduationCap,
              color: 'text-[#0C969C]',
              bg: 'bg-[#274D60]/70 border-[#0A7075]',
            };
            const IssuerIcon = meta.Icon;

            return (
              <RevealCard key={cert.id} index={index} staggerMs={60}>
                <article className="group h-full rounded-3xl glass-navy hover:border-[#0C969C]/65 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5">
                  <div>
                    {/* Certificate Image Preview */}
                    {cert.certificateImage && (
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="relative block w-full h-40 mb-5 rounded-2xl overflow-hidden border border-[#0A7075] bg-white cursor-pointer"
                        aria-label={`Preview ${cert.title} certificate`}
                      >
                        <img
                          src={cert.certificateImage}
                          alt={`${cert.title} certificate issued by ${cert.issuer}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[#031716]/0 group-hover:bg-[#031716]/45 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#031716]/90 text-xs font-semibold text-[#ECF7F8] border border-[#0C969C]/60">
                            <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                            <span>Inspect Certificate</span>
                          </span>
                        </div>
                      </button>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${meta.bg}`}
                      >
                        <IssuerIcon className={`w-5 h-5 ${meta.color}`} aria-hidden="true" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#032F30] text-[#9EC3D2] border border-[#274D60]">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[#ECF7F8] leading-snug">
                      {cert.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#6BA3BE]">{cert.issuer}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#274D60]/60 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#9EC3D2]">
                      <Calendar className="w-3.5 h-3.5 text-[#0C969C]" />
                      {cert.completedDate}
                    </span>

                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(cert)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#ECF7F8] bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] hover:border-[#0C969C] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </article>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
