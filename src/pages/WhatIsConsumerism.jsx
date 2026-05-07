import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import Timeline from '../components/Timeline';
import TypeCard from '../components/TypeCard';
import { historyTimeline, keyConcepts } from '../data/consumerismData';

export default function WhatIsConsumerism() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-forest to-green text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Consumerism</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Understanding Consumerism
          </h1>
          <p className="text-cream/75 text-lg md:text-xl leading-relaxed max-w-2xl">
            From Necessity to Excess — how an economic system became a way of life, and who engineered that transition deliberately.
          </p>
        </div>
      </section>

      {/* Definition */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Definition" title="What Is Consumerism?" />
          <ScrollReveal>
            <p className="prose-green mt-6">
              Consumerism is the cultural and economic ideology that equates personal well-being with the acquisition of goods and services in ever-increasing quantities. It differs fundamentally from basic <em>consumption</em> — which refers to meeting genuine needs — by driving desire beyond necessity, toward perpetual want.
            </p>
          </ScrollReveal>
          <PullQuote
            quote="Our enormously productive economy demands that we make consumption our way of life, that we convert the buying and use of goods into rituals, that we seek our spiritual satisfactions, our ego satisfactions, in consumption."
            attribution="Victor Lebow, retail analyst, 1955"
            accent
          />
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="bg-surface rounded-2xl p-5">
                <h4 className="font-display font-semibold text-forest mb-2">Basic Consumption</h4>
                <p className="text-bark/70 text-sm leading-relaxed">Meeting genuine needs: food, shelter, clothing, transportation, communication. Scale is constrained by actual requirement.</p>
              </div>
              <div className="bg-surface rounded-2xl p-5">
                <h4 className="font-display font-semibold text-amber mb-2">Consumerism</h4>
                <p className="text-bark/70 text-sm leading-relaxed">Purchasing beyond genuine need — driven by status, identity, manufactured desire, and the belief that acquisition leads to fulfilment.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pre-industrial */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Historical Context" title="Before Consumerism: The Repair Culture" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Before the Industrial Revolution, goods were scarce, expensive, and built to last. The economic norm was repair and reuse — not replacement. Cobblers extended the life of shoes for years. Tailors mended and remade clothing across generations. Blacksmiths repaired tools rather than producing new ones. The idea of discarding a functional object was economically irrational.
            </p>
            <p className="prose-green mt-4">
              This wasn't virtue — it was simply the constraint imposed by the cost and scarcity of manufactured goods. When the Industrial Revolution changed both, the stage was set for consumerism to emerge as a deliberate cultural project.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="History" title="How Consumerism Was Built: A Timeline" subtitle="From the Industrial Revolution to TikTok Shop — the deliberate construction of a consuming society." center />
          <div className="mt-14">
            <Timeline events={historyTimeline} />
          </div>
        </div>
      </section>

      {/* How it was engineered */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="By Design" title="Consumerism Was Engineered — Not Accidental" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              The post-WWII consumer economy was a deliberate policy decision made by economists, business leaders, and governments facing a specific problem: industrial capacity built for war production now had nothing to produce. The solution was to engineer demand for consumer goods.
            </p>
            <p className="prose-green mt-4">
              Victor Lebow's 1955 prescription — that Americans must make consumption a "way of life" — was not a description but a programme. It was implemented through easy credit, suburban expansion that required cars and appliances, television advertising that manufactured desire, and deliberate policy choices to subsidise consumption over savings.
            </p>
            <p className="prose-green mt-4">
              The "American Dream" was rebranded from liberty and opportunity to ownership and acquisition. Success became measured not in civic participation but in the accumulation of goods. This ideology was then exported globally as the model of development.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Wants vs needs */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Psychology" title="Wants vs. Needs — The Blurring Line" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Abraham Maslow's 1943 hierarchy of needs suggests humans have fundamental needs — physiological safety, belonging, esteem, self-actualisation — that motivate behaviour. Marketing brilliantly exploited this framework: it attached products to the satisfaction of each level of need, manufacturing the belief that the right purchase could meet them.
            </p>
            <ul className="space-y-3 mt-6">
              {[
                ['Safety', 'Home security systems, insurance, pharmaceutical advertising that amplifies health anxiety'],
                ['Belonging', 'Brand communities, fashion as tribal signalling, "everyone who matters has this"'],
                ['Esteem', 'Luxury goods as status markers, conspicuous consumption as proof of worth'],
                ['Self-actualisation', 'Travel, experiences, wellness products sold as identity fulfilment'],
              ].map(([level, desc]) => (
                <li key={level} className="bg-surface rounded-xl p-4 flex gap-3">
                  <span className="text-forest font-bold flex-shrink-0">→</span>
                  <div>
                    <span className="font-semibold text-bark text-sm">{level}: </span>
                    <span className="text-bark/70 text-sm">{desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <PullQuote quote="Luxury becomes necessity over time. Today's smartphone is tomorrow's basic right — and marketers ensure yesterday's smartphone is today's embarrassment." />
        </div>
      </section>

      {/* Key concepts */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Theory" title="Key Concepts in Consumerism Studies" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {keyConcepts.map((c, i) => (
              <TypeCard
                key={c.title}
                icon={c.icon}
                title={c.title}
                description={`${c.thinker} — ${c.definition}`}
                accent={['#2D5016','#8B6914','#4A7C2F','#6B8C3E'][i]}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
