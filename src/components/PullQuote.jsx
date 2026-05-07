import ScrollReveal from './ScrollReveal';

export default function PullQuote({ quote, attribution, accent = false }) {
  return (
    <ScrollReveal>
      <blockquote className={`relative rounded-2xl p-6 md:p-8 my-8
        ${accent
          ? 'bg-forest text-cream border-l-4 border-sage'
          : 'bg-surface border-l-4 border-forest/40'}`}>
        <span className={`absolute top-4 left-6 font-display text-6xl leading-none select-none
          ${accent ? 'text-cream/20' : 'text-forest/15'}`}>"</span>
        <p className={`font-display text-xl md:text-2xl italic leading-relaxed relative z-10
          ${accent ? 'text-cream' : 'text-bark'}`}>
          {quote}
        </p>
        {attribution && (
          <footer className={`mt-4 text-sm font-sans font-semibold tracking-wide
            ${accent ? 'text-sage' : 'text-forest'}`}>
            — {attribution}
          </footer>
        )}
      </blockquote>
    </ScrollReveal>
  );
}
