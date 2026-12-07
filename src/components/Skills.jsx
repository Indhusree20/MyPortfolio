import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Globe,
  MessageSquareText,
  Network,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { FaJava } from 'react-icons/fa';
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
} from 'react-icons/si';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const SKILL_ICON_MAP = {
  python: { Icon: SiPython, color: 'text-[#0C969C]' },
  java: { Icon: FaJava, color: 'text-[#6BA3BE]' },
  c: { Icon: SiC, color: 'text-[#0C969C]' },
  cpp: { Icon: SiCplusplus, color: 'text-[#6BA3BE]' },
  javascript: { Icon: SiJavascript, color: 'text-[#6BA3BE]' },
  html5: { Icon: SiHtml5, color: 'text-[#0C969C]' },
  css3: { Icon: SiCss, color: 'text-[#6BA3BE]' },
  react: { Icon: SiReact, color: 'text-[#0C969C]' },
  nodejs: { Icon: SiNodedotjs, color: 'text-[#6BA3BE]' },
  express: { Icon: SiExpress, color: 'text-[#D8EFF4]' },
  api: { Icon: Globe, color: 'text-[#0C969C]' },
  ml: { Icon: BrainCircuit, color: 'text-[#6BA3BE]' },
  dl: { Icon: Network, color: 'text-[#0C969C]' },
  nlp: { Icon: MessageSquareText, color: 'text-[#6BA3BE]' },
  genai: { Icon: Sparkles, color: 'text-[#0C969C]' },
  analysis: { Icon: BarChart3, color: 'text-[#6BA3BE]' },
  mysql: { Icon: SiMysql, color: 'text-[#0C969C]' },
  mongodb: { Icon: SiMongodb, color: 'text-[#6BA3BE]' },
  git: { Icon: SiGit, color: 'text-[#0C969C]' },
  github: { Icon: SiGithub, color: 'text-[#ECF7F8]' },
  vscode: { Icon: Code2, color: 'text-[#0C969C]' },
  jupyter: { Icon: SiJupyter, color: 'text-[#6BA3BE]' },
};

const CATEGORY_ICON_MAP = {
  languages: Terminal,
  frontend: Code2,
  backend: Server,
  'ai-ds': BrainCircuit,
  databases: Database,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 bg-oceanic-section border-t border-[#274D60]/45 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-[#274D60]/25 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="Core languages, frameworks, AI & data science capabilities, databases, and developer tooling used across projects."
        />

        {/* Interactive Category Tabs */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] text-[#031716] border-transparent shadow-md'
                : 'bg-[#032F30]/85 text-[#9EC3D2] border-[#0A7075]/75 hover:text-[#ECF7F8] hover:border-[#0C969C]'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-[#0C969C] to-[#6BA3BE] text-[#031716] border-transparent shadow-md'
                  : 'bg-[#032F30]/85 text-[#9EC3D2] border-[#0A7075]/75 hover:text-[#ECF7F8] hover:border-[#0C969C]'
              }`}
            >
              {category.title}
            </button>
          ))}
        </Reveal>

        {/* Category Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="rounded-3xl glass-navy hover:border-[#0C969C]/55 p-6 transition-colors duration-200"
              >
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#274D60]/65">
                  <div className="w-10 h-10 rounded-xl bg-[#274D60]/70 border border-[#0A7075] flex items-center justify-center text-[#0C969C]">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#ECF7F8]">
                    {category.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const entry = SKILL_ICON_MAP[skill.iconKey] || {
                      Icon: Code2,
                      color: 'text-[#0C969C]',
                    };
                    const SkillIcon = entry.Icon;
                    return (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#032F30]/90 border border-[#274D60]/70 hover:border-[#0C969C]/70 hover:-translate-y-0.5 transition-all duration-200"
                      >
                        <SkillIcon
                          className={`w-5 h-5 shrink-0 ${entry.color} group-hover:scale-110 transition-transform duration-200`}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-sm font-medium text-[#D8EFF4] leading-snug">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
