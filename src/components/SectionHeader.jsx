import ScrollReveal from './ScrollReveal';

export default function SectionHeader({ eyebrow, title, subtitle, center = false, light = false }) {
  return (
    <ScrollReveal className={center ? 'text-center' : ''}>
      {eyebrow && (
        <span className={`inline-block text-xs font-sans font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full
          ${light ? 'bg-cream/20 text-cream/80' : 'bg-forest/10 text-forest'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4
        ${light ? 'text-cream' : 'text-bark'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed max-w-3xl ${center ? 'mx-auto' : ''}
          ${light ? 'text-cream/80' : 'text-bark/70'}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-4 w-16 h-1 rounded-full ${light ? 'bg-cream/40' : 'bg-forest/30'} ${center ? 'mx-auto' : ''}`} />
    </ScrollReveal>
  );
}
