import { Award, Briefcase, Building2, Calendar, Eye } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

export default function Experience({ onPreviewCertificate }) {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 text-[#ECF7F8] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 rounded-full bg-[#0A7075]/18 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship"
          highlight="Training"
          subtitle="Applied industry training experience in Data Science."
        />

        <div className="relative max-w-5xl">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-7 top-4 bottom-4 w-px bg-gradient-to-b from-[#0C969C] via-[#0A7075] to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCE_DATA.map((exp) => (
              <Reveal key={exp.id} className="relative sm:pl-20">
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-2 top-7 w-10 h-10 rounded-2xl bg-[#032F30] border border-[#0C969C]/55 items-center justify-center text-[#6BA3BE] shadow-md"
                >
                  <Briefcase className="w-5 h-5" />
                </div>

                <article className="glass-navy animated-border-card rounded-3xl p-7 sm:p-9">
                  <div className="grid md:grid-cols-12 gap-7 items-center">
                    <div className="md:col-span-7">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#274D60]/70 text-[#6BA3BE] border border-[#0A7075]">
                        {exp.type}
                      </span>

                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#ECF7F8]">
                        {exp.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#9EC3D2]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#ECF7F8]">
                          <Building2 className="w-4 h-4 text-[#0C969C]" />
                          {exp.organization}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-[#6BA3BE]" />
                          {exp.duration}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-2.5 text-sm text-[#D8EFF4]/85">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0C969C] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Real Certificate Preview Card */}
                    <div className="md:col-span-5">
                      <div className="rounded-2xl bg-[#032F30]/90 text-[#ECF7F8] p-4 border border-[#0A7075]/80 shadow-xl">
                        {exp.certificateImage && (
                          <button
                            type="button"
                            onClick={() =>
                              onPreviewCertificate({
                                title: `${exp.role} — ${exp.credential}`,
                                issuer: exp.organization,
                                completedDate: exp.duration,
                                credentialId: exp.regNo ? `Reg No: ${exp.regNo}` : null,
                                category: 'Internship Certificate',
                                certificateImage: exp.certificateImage,
                              })
                            }
                            className="group relative block w-full overflow-hidden rounded-xl border border-[#0A7075] bg-white mb-4 cursor-pointer"
                            aria-label={`Preview ${exp.organization} ${exp.credential}`}
                          >
                            <img
                              src={exp.certificateImage}
                              alt={`${exp.organization} ${exp.credential} for ${exp.role}`}
                              loading="lazy"
                              className="w-full h-44 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-[#031716]/0 group-hover:bg-[#031716]/45 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#031716]/90 text-xs font-semibold text-[#ECF7F8] border border-[#0C969C]/60">
                                <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                                <span>Enlarge</span>
                              </span>
                            </div>
                          </button>
                        )}

                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[11px] text-[#9EC3D2] uppercase tracking-wider font-semibold">
                              Credential Awarded
                            </p>
                            <p className="mt-0.5 flex items-center gap-1.5 font-display text-sm font-bold text-[#ECF7F8]">
                              <Award className="w-4 h-4 text-[#0C969C]" />
                              {exp.credential}
                            </p>
                          </div>

                          {exp.certificateImage && (
                            <button
                              type="button"
                              onClick={() =>
                                onPreviewCertificate({
                                  title: `${exp.role} — ${exp.credential}`,
                                  issuer: exp.organization,
                                  completedDate: exp.duration,
                                  credentialId: exp.regNo ? `Reg No: ${exp.regNo}` : null,
                                  category: 'Internship Certificate',
                                  certificateImage: exp.certificateImage,
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#031716] hover:bg-[#274D60]/80 border border-[#0A7075] text-[#ECF7F8] transition-colors cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                              <span>View</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
