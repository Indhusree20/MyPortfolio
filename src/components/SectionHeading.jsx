import { Reveal } from './MotionPrimitives';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-3xl mb-12 sm:mb-14 ${alignClasses}`}>
      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase mb-3.5 text-[#5eead4]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6]" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.02em] leading-tight text-[#ECF7F8]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-[#0C969C] via-[#4BB2BC] to-[#6BA3BE] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#9EC3D2]">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
