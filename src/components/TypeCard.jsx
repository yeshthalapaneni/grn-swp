import * as Icons from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function TypeCard({ icon, title, description, example, accent, delay = 0 }) {
  const Icon = Icons[icon] || Icons.Circle;
  return (
    <ScrollReveal delay={delay}>
      <div className="bg-surface rounded-2xl p-6 shadow-card hover:shadow-hover transition-all duration-200 hover:-translate-y-1 h-full flex flex-col">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: accent + '1a' }}>
          <Icon size={24} style={{ color: accent }} />
        </div>
        <h3 className="font-display font-bold text-bark text-lg mb-2">{title}</h3>
        <p className="text-bark/70 text-sm leading-relaxed flex-1">{description}</p>
        {example && (
          <div className="mt-4 p-3 bg-cream rounded-xl border border-forest/10">
            <p className="text-xs font-sans font-semibold text-forest uppercase tracking-wide mb-1">Real Example</p>
            <p className="text-bark/80 text-sm">{example}</p>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}
