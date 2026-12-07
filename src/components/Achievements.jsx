import { Award, Building2, Calendar, Camera, Eye, Medal, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { Reveal, RevealCard } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

export default function Achievements({ onPreviewCertificate }) {
  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 text-[#ECF7F8] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Awards"
          title="Recognition &"
          highlight="Milestones"
          subtitle="First-place engineering recognition and documented award moments."
        />

        <div className="space-y-10">
          {ACHIEVEMENTS_DATA.map((item) => (
            <div key={item.id} className="space-y-8">
              <Reveal>
                <article className="relative rounded-3xl glass-navy animated-border-card text-[#ECF7F8] p-7 sm:p-10 overflow-hidden">
                  {/* Ambient highlight glows */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0A7075]/25 blur-[95px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-1/4 w-64 h-64 rounded-full bg-[#0C969C]/15 blur-[95px]"
                  />

                  <div className="relative grid lg:grid-cols-12 gap-8 items-center">
                    {/* Trophy & Certificate Visual */}
                    <div className="lg:col-span-4 flex flex-col items-center">
                      {item.certificateImage ? (
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewCertificate({
                              title: item.awardTitle,
                              issuer: `${item.event} · ${item.institution}`,
                              completedDate: item.date,
                              category: 'Achievement Certificate',
                              certificateImage: item.certificateImage,
                            })
                          }
                          className="group relative w-full max-w-[17rem] rounded-2xl overflow-hidden border-2 border-[#0C969C]/55 shadow-2xl shadow-black/45 cursor-pointer"
                          aria-label={`View ${item.awardTitle} certificate`}
                        >
                          <img
                            src={item.certificateImage}
                            alt={`${item.awardTitle} Certificate of Appreciation`}
                            loading="lazy"
                            className="w-full h-64 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#031716] via-[#031716]/85 to-transparent p-3 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#032F30] text-[#ECF7F8] border border-[#0C969C]/55">
                              <Trophy className="w-3 h-3 text-[#0C969C]" />
                              1st Prize
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D8EFF4]">
                              <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                              View
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-br from-[#0A7075]/45 to-[#032F30] border border-[#0C969C]/50 flex flex-col items-center justify-center shadow-xl">
                          <Trophy className="w-14 h-14 text-[#6BA3BE]" />
                          <span className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#274D60] text-[#ECF7F8] border border-[#0C969C]/40">
                            <Medal className="w-3 h-3" />
                            1st Place
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Achievement Details */}
                    <div className="lg:col-span-8">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#274D60]/70 text-[#6BA3BE] border border-[#0A7075]">
                        <Award className="w-3.5 h-3.5 text-[#0C969C]" />
                        <span>Featured Achievement · {item.event}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#ECF7F8]">
                        {item.awardTitle}
                      </h3>

                      <p className="mt-2 text-base sm:text-lg text-[#D8EFF4]/85">
                        {item.description}
                      </p>

                      <div className="mt-6 grid sm:grid-cols-3 gap-3.5">
                        <div className="rounded-2xl bg-[#031716]/85 border border-[#274D60]/75 px-4 py-3">
                          <div className="flex items-center gap-2 text-xs text-[#9EC3D2]">
                            <Building2 className="w-3.5 h-3.5 text-[#0C969C]" />
                            <span>Host Institution</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#ECF7F8]">
                            {item.institution}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#031716]/85 border border-[#274D60]/75 px-4 py-3">
                          <div className="flex items-center gap-2 text-xs text-[#9EC3D2]">
                            <Users className="w-3.5 h-3.5 text-[#0C969C]" />
                            <span>Organized By</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#ECF7F8]">
                            {item.organizedBy}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#031716]/85 border border-[#274D60]/75 px-4 py-3">
                          <div className="flex items-center gap-2 text-xs text-[#9EC3D2]">
                            <Calendar className="w-3.5 h-3.5 text-[#6BA3BE]" />
                            <span>Date</span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#ECF7F8]">
                            {item.date}
                          </p>
                        </div>
                      </div>

                      {item.certificateImage && (
                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() =>
                              onPreviewCertificate({
                                title: item.awardTitle,
                                issuer: `${item.event} · ${item.institution}`,
                                completedDate: item.date,
                                category: 'Achievement Certificate',
                                certificateImage: item.certificateImage,
                              })
                            }
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] hover:from-[#6BA3BE] hover:to-[#0C969C] text-[#031716] shadow-md transition-all cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Award Certificate</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>

              {/* Event & Award Moments Gallery */}
              {item.gallery && item.gallery.length > 0 && (
                <div>
                  <Reveal>
                    <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-[#D8EFF4]">
                      <Camera className="w-4 h-4 text-[#0C969C]" />
                      <span>Event &amp; Award Highlights</span>
                    </div>
                  </Reveal>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {item.gallery
                      .filter((g) => g.id !== 'kite-cert')
                      .map((photo, idx) => (
                        <RevealCard key={photo.id} index={idx} staggerMs={60}>
                          <button
                            type="button"
                            onClick={() =>
                              onPreviewCertificate({
                                title: photo.title,
                                issuer: photo.issuer,
                                completedDate: photo.date,
                                category: 'Award & Event Highlight',
                                certificateImage: photo.image,
                              })
                            }
                            className="group w-full h-full text-left rounded-2xl glass-navy overflow-hidden hover:border-[#0C969C]/70 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                          >
                            <div className="relative h-44 w-full overflow-hidden bg-[#032F30]">
                              <img
                                src={photo.image}
                                alt={photo.caption}
                                loading="lazy"
                                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-[#031716]/0 group-hover:bg-[#031716]/45 transition-colors flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#031716]/90 text-xs font-semibold text-[#ECF7F8] border border-[#0C969C]/55">
                                  <Eye className="w-3.5 h-3.5 text-[#0C969C]" />
                                  <span>Inspect</span>
                                </span>
                              </div>
                            </div>
                            <div className="p-3.5">
                              <p className="font-display text-sm font-bold text-[#ECF7F8] leading-snug">
                                {photo.title}
                              </p>
                              <p className="mt-1 text-xs text-[#9EC3D2] line-clamp-2">
                                {photo.caption}
                              </p>
                            </div>
                          </button>
                        </RevealCard>
                      ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
