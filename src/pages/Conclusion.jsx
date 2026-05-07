import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';

const crisisSummary = [
  { topic: 'Plastic', stat: '400M+ tonnes/year', fact: 'Only 9% ever recycled. Microplastics now found in human blood, placentas, and breast milk.', to: '/waste/plastic' },
  { topic: 'Food Waste', stat: '1.3B tonnes/year', fact: 'We waste enough food to feed every hungry person twice over, while 733M go without.', to: '/waste/food' },
  { topic: 'E-Waste', stat: '62M tonnes in 2023', fact: 'Only 22% formally recycled. $62.5B in recoverable materials discarded or informally processed.', to: '/waste/ewaste' },
  { topic: 'Fast Fashion', stat: '92M tonnes textiles/year', fact: 'Average garment worn 7–10 times before disposal. Rana Plaza showed the human cost of cheap clothing.', to: '/consumerism/fast-fashion' },
  { topic: 'Carbon', stat: '15T CO₂/capita (US)', fact: 'Household consumption accounts for ~60% of global GHG emissions. The richest 10% emit 50% of total carbon.', to: '/waste/carbon' },
  { topic: 'Planned Obsolescence', stat: '2–3yr replacement cycles', fact: 'Products are deliberately designed to fail. The Right to Repair movement is fighting back — and winning.', to: '/consumerism/planned-obsolescence' },
];

const solutions = [
  { label: 'Extended Producer Responsibility laws', done: true },
  { label: 'EU Right to Repair (2024)', done: true },
  { label: 'France anti-food-waste supermarket law', done: true },
  { label: 'Germany pfand deposit system — 98% bottle return rate', done: true },
  { label: 'Circular economy frameworks spreading globally', done: false },
  { label: 'Carbon pricing in 70+ jurisdictions', done: true },
  { label: 'Fast fashion advertising restrictions', done: false },
];

const links = [
  { label: 'What Is Consumerism?', to: '/consumerism/what-is' },
  { label: 'Planned Obsolescence', to: '/consumerism/planned-obsolescence' },
  { label: 'Fast Fashion', to: '/consumerism/fast-fashion' },
  { label: 'Psychology of Buying', to: '/consumerism/psychology' },
  { label: 'Economic System', to: '/consumerism/economics' },
  { label: 'Plastic Waste', to: '/waste/plastic' },
  { label: 'Food Waste', to: '/waste/food' },
  { label: 'E-Waste', to: '/waste/ewaste' },
  { label: 'Carbon & Climate', to: '/waste/carbon' },
  { label: 'Global Stats', to: '/stats' },
  { label: 'Solutions', to: '/solutions' },
];

export default function Conclusion() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-br from-forest to-green text-cream text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-t from-bark" />
        <div className="max-w-3xl mx-auto relative z-10">
          <Leaf size={40} className="text-sage mx-auto mb-6 opacity-60" />
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Where Do We Go<br />From Here?
          </h1>
          <p className="text-cream/75 text-lg md:text-xl leading-relaxed">
            You've seen the data, understood the systems, and traced the human cost. Now the question is what we do with that knowledge.
          </p>
        </div>
      </section>

      {/* Crisis summary */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <SectionHeader eyebrow="The Full Picture" title="Crisis Recap — Six Interconnected Problems" center />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {crisisSummary.map((c, i) => (
              <ScrollReveal key={c.topic} delay={i * 0.08}>
                <Link to={c.to} className="group block bg-surface rounded-2xl p-5 shadow-card hover:shadow-hover hover:-translate-y-1 transition-all h-full">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-bold text-forest text-lg">{c.topic}</h3>
                    <span className="text-xs font-mono bg-forest/10 text-forest px-2 py-0.5 rounded-lg ml-2 flex-shrink-0">{c.stat}</span>
                  </div>
                  <p className="text-bark/70 text-sm leading-relaxed">{c.fact}</p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-forest font-medium group-hover:gap-2 transition-all">
                    Explore <ArrowRight size={12} />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* The systemic problem */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Root Cause" title="It's the System, Not Just You" />
          <ScrollReveal>
            <div className="space-y-4 text-bark/75 text-base leading-relaxed mt-6">
              <p>Every crisis documented on GreenSwap shares a common architecture: costs are externalised, profits are privatised, and the damage is borne by communities, ecosystems, and future generations who had no say in the transaction.</p>
              <p>Planned obsolescence isn't a side effect — it's a business model. Fast fashion's pollution isn't an accident — it's the result of industry lobbying against accountability. The plastic crisis wasn't inevitable — it was created by oil companies who knew recycling wouldn't work and funded a PR campaign to say otherwise.</p>
              <p>Individual choices matter. But they matter most as political acts — as signals, as market pressure, and as identity commitments that aggregate into cultural shifts. The real leverage is in policy, corporate accountability, and system redesign.</p>
            </div>
          </ScrollReveal>
          <PullQuote
            quote="The crisis of overconsumption is not a crisis of human nature. It's a crisis of a system optimised for extraction rather than flourishing."
            accent
          />
        </div>
      </section>

      {/* Solutions progress */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Progress" title="Solutions Already in Motion" />
          <div className="mt-8 space-y-3">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.07}>
                <div className="flex items-center gap-3 bg-surface rounded-xl px-4 py-3">
                  <CheckCircle2 size={18} className={s.done ? 'text-forest flex-shrink-0' : 'text-bark/25 flex-shrink-0'} />
                  <span className={`text-sm ${s.done ? 'text-bark/80' : 'text-bark/45'}`}>{s.label}</span>
                  <span className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-full ${s.done ? 'bg-forest/10 text-forest' : 'bg-bark/8 text-bark/40'}`}>
                    {s.done ? 'In place' : 'In progress'}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-8">
            <Link to="/solutions" className="btn-primary inline-flex">
              Full Solutions Guide <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Final closing quote */}
      <section className="py-24 px-4 bg-forest">
        <ScrollReveal className="max-w-3xl mx-auto text-center">
          <p className="text-sage text-xs font-semibold tracking-widest uppercase mb-6">Closing Statement</p>
          <blockquote className="font-display font-bold text-cream text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
            "The knowledge exists.<br className="hidden md:block" /> The tools exist.<br className="hidden md:block" />
            <span className="text-sage">What's missing is will."</span>
          </blockquote>
          <p className="text-cream/60 text-base mb-10 max-w-xl mx-auto">
            GreenSwap was built by students who believe that education is the first step toward systemic change. Thank you for engaging with this work.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/team" className="inline-flex items-center gap-2 bg-cream text-forest px-5 py-3 rounded-xl font-semibold text-sm hover:bg-cream/90 transition-colors">
              Meet the Team
            </Link>
            <Link to="/" className="inline-flex items-center gap-2 border border-cream/30 text-cream/80 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-cream/10 transition-colors">
              Back to Home
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* All links */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-8">
            <p className="text-bark/50 text-xs font-semibold tracking-widest uppercase">Explore All Topics</p>
          </ScrollReveal>
          <div className="flex flex-wrap gap-3 justify-center">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-forest border border-forest/20 hover:bg-forest hover:text-cream transition-colors px-4 py-2 rounded-xl">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
