import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import TypeCard from '../components/TypeCard';
import { cognitiveBiases } from '../data/consumerismData';

const breakingCycle = [
  { rule: 'The 30-Day Rule', desc: 'Wait 30 days before purchasing anything non-essential. After 30 days, most manufactured desires have faded.' },
  { rule: 'Mindful Consumption', desc: 'Ask: Do I need this, or do I want to need it? What problem does this actually solve? What will I be giving up to acquire it?' },
  { rule: 'Identity Decoupling', desc: 'Practise separating self-worth from possessions. What would remain of your identity if your possessions were gone?' },
  { rule: 'Experience Over Objects', desc: 'Research consistently shows experiential purchases produce more lasting happiness than material ones. Redirect budget accordingly.' },
  { rule: 'Curate, Don\'t Accumulate', desc: 'Decide in advance what a \'full\' life looks like in terms of possessions — and stop acquiring when you reach it.' },
];

export default function Psychology() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-green to-forest text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Consumerism</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Why We Buy:<br />The Mind Behind the Market
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            $1 trillion per year is spent constructing your desires. Understanding how it works is the first step to opting out.
          </p>
        </div>
      </section>

      {/* Advertising machine */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Scale" title="The Advertising Machine" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 mb-8">
            {[['~$1T', 'Global ad spend per year'], ['6,000–10,000', 'Ads the average person sees daily'], ['$13B/yr', 'Spent targeting children under 12']].map(([v, l]) => (
              <ScrollReveal key={l}>
                <div className="bg-surface rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-forest text-2xl">{v}</div>
                  <div className="text-bark/65 text-xs mt-1 leading-snug">{l}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <p className="prose-green">
              Advertising is not primarily in the business of communicating product information. It is in the business of creating associations — between products and identities, desires, fears, and aspirations. A car advertisement sells freedom and status. A perfume advertisement sells desire and belonging. The product is the vehicle; the emotion is the sale.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Hedonic treadmill */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Psychology" title="The Hedonic Treadmill" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              The hedonic adaptation principle — coined by psychologists Brickman and Campbell in 1971 — observes that humans rapidly adapt to changes in circumstance, returning to a stable baseline of happiness regardless of gains or losses.
            </p>
            <p className="prose-green mt-4">
              For consumption, this means: the dopamine spike of anticipation is real, the post-purchase satisfaction is real but brief, and within weeks the new purchase becomes the new baseline. The emotional pressure to consume again rebuilds. The treadmill resumes.
            </p>
          </ScrollReveal>
          <PullQuote
            quote="The things you own end up owning you. It's only after you lose everything that you're free to do anything."
            attribution="Chuck Palahniuk, Fight Club — a cultural crystallisation of hedonic adaptation"
          />
        </div>
      </section>

      {/* Social signalling */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Status" title="Social Signalling & Conspicuous Consumption" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Thorstein Veblen's 1899 analysis of the leisure class identified a phenomenon he called "conspicuous consumption" — the purchase of goods not for their utility but for their visibility to others. The Rolex is not purchased to tell the time; it is purchased to communicate the wearer's economic position.
            </p>
            <p className="prose-green mt-4">
              Social media has industrialised this process. Instagram, TikTok, and YouTube transformed private consumption into public performance — "haul culture" made purchasing itself the content. The audience is now global, the status competition never ends, and every platform is engineered to maximise the envy that drives consumption.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Cognitive biases */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <SectionHeader eyebrow="Manipulation" title="Six Cognitive Biases Exploited by Marketers" subtitle="Marketers don't create these biases — they identify existing cognitive shortcuts and design purchasing environments to exploit them." center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cognitiveBiases.map((b, i) => (
              <TypeCard
                key={b.name}
                icon={b.icon}
                title={b.name}
                description={`${b.trigger} — ${b.mechanism}`}
                accent={['#2D5016','#8B6914','#4A7C2F','#6B8C3E','#2D5016','#8B6914'][i]}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cognitive dissonance */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Gap" title="Cognitive Dissonance & the Eco-Aware Consumer" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Research consistently shows that most people are aware overconsumption is environmentally harmful — and continue overconsumming anyway. This gap between belief and behaviour is managed through a set of well-documented rationalisations:
            </p>
            <ul className="mt-5 space-y-3">
              {[
                '"My choices don\'t matter at the systemic scale" — displacement of responsibility',
                '"This item is sustainably made" — greenwashing acceptance as permission slip',
                '"I\'ll consume less from next month" — temporal discounting of future cost',
                '"I\'m not as bad as [other person/country]" — downward social comparison',
                '"I need this for work / health / the kids" — necessity reclassification',
              ].map((r) => (
                <li key={r} className="flex gap-3 bg-surface rounded-xl p-3">
                  <span className="text-amber flex-shrink-0 font-bold">›</span>
                  <span className="text-bark/75 text-sm italic">{r}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Social media amplification */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Platform Design" title="The Social Media Amplification Loop" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Social media platforms are not passive distribution channels for consumption content — they are active systems engineered to maximise desire. TikTok's algorithm surfaces high-engagement content, and high-engagement content disproportionately features aspirational purchases. The result is an environment where consumption is the ambient condition.
            </p>
            <p className="prose-green mt-4">
              TikTok Shop (launched 2023) represents the logical endpoint: the purchasing transaction is embedded directly into the entertainment stream. The friction between watching and buying has been reduced to a single tap. Parasocial trust in influencers — built over months of authentic-feeling content — is monetised at the moment of lowest resistance.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Breaking the cycle */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Tools" title="Breaking the Cycle" light />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {breakingCycle.map((b, i) => (
              <ScrollReveal key={b.rule} delay={i * 0.1}>
                <div className="bg-cream/10 rounded-2xl p-5 h-full">
                  <h4 className="font-display font-bold text-cream text-base mb-2">{b.rule}</h4>
                  <p className="text-cream/70 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
