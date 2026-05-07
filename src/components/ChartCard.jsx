import ScrollReveal from './ScrollReveal';

export default function ChartCard({ title, description, source, children }) {
  return (
    <ScrollReveal>
      <div className="bg-surface rounded-2xl shadow-card p-6 md:p-8">
        <h3 className="font-display font-bold text-bark text-lg md:text-xl mb-2">{title}</h3>
        {description && (
          <p className="text-bark/65 text-sm mb-6 leading-relaxed">{description}</p>
        )}
        <div className="w-full">{children}</div>
        {source && (
          <p className="mt-4 text-xs text-bark/40 font-sans italic">Source: {source}</p>
        )}
      </div>
    </ScrollReveal>
  );
}
