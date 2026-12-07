import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS_DATA } from '../data/portfolioData';
import { EDITORIAL_EASE } from './MotionPrimitives';
import ProjectModal from './ProjectModal';
import ProjectVisual from './ProjectVisuals';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 w-[30rem] h-[30rem] rounded-full bg-[#0A7075]/18 blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Engineered"
          highlight="Projects"
          subtitle="Production-oriented full-stack applications, urban digital twin visualizations, and machine learning security systems."
        />

        <div className="grid lg:grid-cols-3 gap-7">
          {PROJECTS_DATA.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="group glass-navy animated-border-card rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#031716]/80"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#6BA3BE]">
                    <span className="px-2 py-0.5 rounded-md bg-[#274D60]/70 border border-[#0A7075] text-[#ECF7F8]">
                      #{project.number}
                    </span>
                    <span className="text-[#9EC3D2] truncate">{project.category}</span>
                  </span>
                </div>

                {/* Stylized Visual Preview */}
                <ProjectVisual type={project.visualType} />

                {/* Title & Summary */}
                <h3 className="mt-5 font-display text-xl font-bold text-[#ECF7F8] group-hover:text-[#6BA3BE] transition-colors leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#9EC3D2]">
                  {project.summary}
                </p>

                {/* Top Key Features */}
                <ul className="mt-4 space-y-2">
                  {project.keyFeatures.slice(0, 2).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-[#D8EFF4]/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0C969C] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#032F30] text-[#D8EFF4] border border-[#274D60]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 7 && (
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#274D60]/70 text-[#6BA3BE] border border-[#0A7075]">
                      +{project.technologies.length - 7} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-[#274D60]/60 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#031716] bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] hover:from-[#6BA3BE] hover:to-[#0C969C] transition-all cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>Project Details</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#ECF7F8] bg-[#032F30] hover:bg-[#274D60]/80 border border-[#0A7075] hover:border-[#0C969C] transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0C969C]" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
