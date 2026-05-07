import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import Timeline from '../components/Timeline';
import TypeCard from '../components/TypeCard';
import ChartCard from '../components/ChartCard';
import { obsolescenceTypes } from '../data/consumerismData';

const historyEvents = [
  { year: '1924', event: 'The Phoebus Cartel', detail: 'Lightbulb manufacturers — including GE, Osram, and Philips — met in Geneva and agreed to cap bulb lifespan at 1,000 hours. Before the cartel, bulbs lasted 2,500+ hours. This is the earliest documented case of planned obsolescence.' },
  { year: '1920s', event: 'Alfred Sloan\'s "Dynamic Obsolescence"', detail: 'GM\'s CEO introduced annual model changes — not for engineering improvement, but to make previous year\'s cars feel outdated. Style, not function, drove annual replacement.' },
  { year: '1940s', event: 'Nylon Stocking Conspiracy', detail: 'DuPont\'s original nylon formulation was extraordinarily durable. The company deliberately weakened the formula so stockings would snag and tear more readily — driving faster repurchasing.' },
  { year: '1950s', event: 'Planned Obsolescence Goes Mainstream', detail: 'Industrial designer Brooks Stevens coined the term in 1954, defining it as "instilling in the buyer the desire to own something a little newer, a little better, a little sooner than is necessary."' },
  { year: '2020', event: 'Apple Fined €25M (France)', detail: 'Apple admitted to deliberately slowing older iPhones through iOS updates without informing customers. French authorities fined the company €25 million for consumer deception.' },
];

const lifespanData = [
  { product: 'Refrigerator', s1960: 20, s2023: 10 },
  { product: 'Washing Machine', s1960: 18, s2023: 8 },
  { product: 'Television', s1960: 15, s2023: 7 },
  { product: 'Clothing', s1960: 12, s2023: 3 },
  { product: 'Smartphone', s1960: 0, s2023: 2.5 },
  { product: 'Laptop', s1960: 0, s2023: 4 },
];

const caseStudies = [
  { title: 'Apple & iPhone Slowdowns', details: 'Apple\'s "batterygate" — confirmed 2017, fined 2020. iOS updates deliberately throttled older iPhone CPUs, creating sluggishness that pushed upgrades. Settled for $500M class action in the US.' },
  { title: 'Printer Ink Cartridges', details: 'HP, Epson, and others embed chips in cartridges that disable them before ink is exhausted. A BBC investigation found "empty" cartridges still containing 20–45% of ink. The chip\'s expiry date, not the ink level, triggers the "replace" signal.' },
  { title: 'IKEA Furniture Design', details: 'IKEA\'s flat-pack system uses particleboard and proprietary fittings that are difficult to reassemble after moving. Items survive one move, on average. The design creates replacement demand tied to mobility.' },
  { title: 'Fast Fashion Construction', details: 'Seams stitched to last approximately 10 washes. Zips that fail. Hems that unravel. Synthetic fabrics that pill. Every construction choice made to accelerate disposal and repurchase.' },
];

export default function PlannedObsolescence() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-forest to-forest-dark text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Consumerism</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Built to Break
          </h1>
          <p className="text-cream/75 text-lg md:text-xl max-w-2xl">
            The secret behind your products — why they fail when they do, and who profits from the timing.
          </p>
        </div>
      </section>

      {/* Definition */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Definition" title="What Is Planned Obsolescence?" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Planned obsolescence is the deliberate design of products with artificially limited lifespans — so that they fail, become unfashionable, or require replacement sooner than engineering would naturally demand.
            </p>
            <p className="prose-green mt-4">
              The business logic is simple and brutal: a product lasting 2 years generates 5× the demand of a product lasting 10 years. In a system that requires perpetual growth, durable goods are a structural threat.
            </p>
          </ScrollReveal>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[['2 years', '5× demand cycle', 'Current average smartphone lifespan'], ['10 years', '1× demand cycle', 'Engineering-possible lifespan'], ['$500M', 'Apple settlement', 'US class action for deliberate slowdowns']].map(([val, label, sub]) => (
              <ScrollReveal key={val}>
                <div className="bg-surface rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-forest text-2xl">{val}</div>
                  <div className="font-semibold text-bark text-sm mt-1">{label}</div>
                  <div className="text-bark/55 text-xs mt-1">{sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <PullQuote
            quote="Instilling in the buyer the desire to own something a little newer, a little better, a little sooner than is necessary."
            attribution="Brooks Stevens, industrial designer, defining planned obsolescence, 1954"
          />
        </div>
      </section>

      {/* History */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="History" title="It Started with a Lightbulb" subtitle="The Phoebus Cartel of 1924 is the origin point — but the practice spread across every industry." center />
          <div className="mt-12">
            <Timeline events={historyEvents} />
          </div>
        </div>
      </section>

      {/* Four types */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <SectionHeader eyebrow="Taxonomy" title="The Four Types of Planned Obsolescence" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {obsolescenceTypes.map((t, i) => (
              <TypeCard key={t.type} icon={t.icon} title={t.type + ' Obsolescence'} description={t.description} example={t.example} accent={t.color} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Real Examples" title="Case Studies" />
          <div className="mt-8 space-y-4">
            {caseStudies.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.1}>
                <div className="bg-cream rounded-2xl p-5 border-l-4 border-forest/30">
                  <h4 className="font-display font-bold text-bark text-base mb-2">{c.title}</h4>
                  <p className="text-bark/70 text-sm leading-relaxed">{c.details}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lifespan chart */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto">
          <SectionHeader eyebrow="Data" title="Average Product Lifespan: 1960 vs. Today" />
          <ChartCard
            title="Product Lifespan Comparison (Years)"
            description="Average expected lifespan of common products in the 1960s versus today. The decline is not technological regression — it's engineered."
            source="iFixit; European Environmental Agency; consumer research estimates"
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={lifespanData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis dataKey="product" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} unit=" yrs" />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v} years`]} />
                <Bar dataKey="s1960" name="1960s" fill="#2D5016" radius={[4, 4, 0, 0]} />
                <Bar dataKey="s2023" name="Today" fill="#8B6914" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Right to Repair */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Fightback" title="The Right to Repair Movement" light />
          <ScrollReveal>
            <p className="text-cream/75 text-base leading-relaxed mt-4">
              The Right to Repair movement demands that consumers and independent repair shops have access to parts, manuals, and tools to fix their own devices — removing the manufacturer monopoly on repair.
            </p>
            <div className="mt-6 space-y-3">
              {[
                ['EU Right to Repair Law (2024)', 'Manufacturers must provide spare parts for 7–10 years. Covers smartphones, laptops, TVs, appliances. Repairability scores mandatory on labels.'],
                ['US State Legislation', 'Colorado, California, Minnesota have passed Right to Repair laws. Federal legislation proposed in 2024.'],
                ['iFixit & Repair Cafes', 'iFixit publishes free repair manuals for thousands of devices. 2,500+ repair cafes worldwide offer free repair help.'],
                ['Corporate Resistance', 'Apple, John Deere, and medical device manufacturers spent $25M+ lobbying against repair legislation, citing "safety" concerns.'],
              ].map(([title, desc]) => (
                <div key={title} className="bg-cream/10 rounded-xl p-4">
                  <h4 className="font-semibold text-cream text-sm mb-1">{title}</h4>
                  <p className="text-cream/70 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
