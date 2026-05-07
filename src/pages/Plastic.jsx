import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import ChartCard from '../components/ChartCard';
import { plasticProduction, oceanAccumulation, plasticTypes, recyclingByMaterial } from '../data/plasticData';

const solutions = [
  { title: 'Extended Producer Responsibility', desc: 'Producers pay for the end-of-life management of their packaging. Creates financial incentive to use less and design for recyclability.' },
  { title: 'Deposit Return Schemes', desc: 'Germany\'s pfand system achieves 98% bottle return rate. UK and Scotland implementing similar systems from 2025.' },
  { title: 'Material Substitution', desc: 'Seaweed packaging, mycelium materials, edible cutlery — where plastic can be genuinely replaced. Not a silver bullet, but part of the solution.' },
  { title: 'Regulatory Bans', desc: 'Single-use plastic bans in Kenya, EU, India, and 127 other countries have reduced targeted item use by 60–90% where enforced.' },
];

export default function Plastic() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-green to-forest text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Waste</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            The Plastic Planet:<br />A Crisis 70 Years in the Making
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            400 million tonnes per year. 9% ever recycled. Microplastics now found in the deepest ocean, the highest mountain, and your blood.
          </p>
        </div>
      </section>

      {/* Rise of plastic */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="History" title="The Rise of Plastic" />
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[['1907', 'Bakelite invented'], ['2M tonnes', 'Production in 1950'], ['400M tonnes', 'Production in 2023'], ['1.1B tonnes', 'Projected by 2050']].map(([v, l]) => (
              <ScrollReveal key={l}>
                <div className="bg-surface rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-forest text-xl mb-1">{v}</div>
                  <div className="text-bark/60 text-xs">{l}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ChartCard title="Global Plastic Production 1950–2050" description="Actual production and projected trajectory at current rates. The dashed line shows where we're heading." source="OECD Global Plastics Outlook 2022">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={plasticProduction}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}M tonnes`]} />
                <Line type="monotone" dataKey="tonnes" stroke="#2D5016" strokeWidth={2.5} dot={false} name="Million tonnes" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Plastic types */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Material Guide" title="The 7 Plastic Types — What's Actually Recyclable" subtitle="The chasing arrows symbol does not mean recyclable. It identifies the resin type." />
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {plasticTypes.map((p) => (
              <ScrollReveal key={p.code}>
                <div className={`rounded-2xl p-4 text-center border-2 ${p.recyclable ? 'border-forest/30 bg-forest/5' : 'border-amber/30 bg-amber/5'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-lg ${p.recyclable ? 'bg-forest text-cream' : 'bg-amber text-cream'}`}>{p.code}</div>
                  <div className="font-bold text-bark text-xs">{p.name}</div>
                  <div className="text-bark/55 text-xs mt-1 leading-tight">{p.uses}</div>
                  <div className={`text-xs font-semibold mt-2 ${p.recyclable ? 'text-forest' : 'text-amber'}`}>{p.recyclable ? '✓ Recyclable' : '✗ Usually not'}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recycling myth */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Big Lie" title="The Recycling Myth — Exposed" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Internal oil industry documents from the 1970s — released in 2020 — show that petrochemical companies knew recycling plastic was not economically viable and would never work at scale. They funded the "Keep America Beautiful" campaign specifically to shift public focus onto consumer behaviour — and away from producer responsibility.
            </p>
          </ScrollReveal>
          <div className="mt-6 space-y-4">
            {[
              ['9%', 'Of all plastic ever produced has been recycled'],
              ['12%', 'Has been incinerated'],
              ['79%', 'Is in landfills, dumps, or the natural environment'],
              ['2018', 'China\'s National Sword policy — Western countries discovered their recycling was largely fake'],
            ].map(([stat, fact]) => (
              <ScrollReveal key={stat}>
                <div className="flex gap-4 bg-surface rounded-xl p-4">
                  <span className="font-display font-bold text-forest text-2xl w-16 flex-shrink-0">{stat}</span>
                  <p className="text-bark/75 text-sm self-center">{fact}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <PullQuote quote="Virgin plastic is cheaper than recycled plastic. That's the whole problem in one sentence. The economics of recycling were never designed to work." accent />
        </div>
      </section>

      {/* Ocean crisis */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Ocean Crisis" title="8–10 Million Tonnes Enter the Ocean Every Year" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[['1.6M km²', 'Great Pacific Garbage Patch', 'Twice the size of Texas'], ['8–10M', 'Tonnes entering oceans/year', 'Equivalent to a garbage truck per minute'], ['500+', 'Years for a plastic bag', 'Used for 12 minutes on average']].map(([v, l, sub]) => (
              <ScrollReveal key={l}>
                <div className="bg-cream rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-forest text-2xl mb-1">{v}</div>
                  <div className="font-semibold text-bark text-sm mb-1">{l}</div>
                  <div className="text-bark/55 text-xs">{sub}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ChartCard title="Ocean Plastic Accumulation (Million Tonnes)" description="Estimated cumulative plastic in the world's oceans. Rivers serve as the primary transport mechanism — 10 rivers carry 90% of ocean-bound plastic." source="Science (Jambeck et al.); Ocean Conservancy">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={oceanAccumulation}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}M tonnes`]} />
                <Area type="monotone" dataKey="million_tonnes" stroke="#2D5016" fill="#2D5016" fillOpacity={0.2} name="Ocean plastic" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Microplastics */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Invisible Invasion" title="Microplastics: Everywhere, Forever" light />
          <ScrollReveal>
            <p className="text-cream/75 mt-4 leading-relaxed">
              Microplastics — particles under 5mm from plastic breakdown and synthetic clothing — have colonised the entire planet. They have been found in:
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {['Human blood', 'Human lungs', 'Placentas', 'Breast milk', 'Testicles', 'Arctic ice', 'Mariana Trench (deepest ocean)', 'Summit of Mount Everest'].map(loc => (
                <div key={loc} className="bg-cream/10 rounded-xl px-3 py-2 text-cream/80 text-sm flex items-center gap-2">
                  <span className="text-sage">•</span> {loc}
                </div>
              ))}
            </div>
            <div className="mt-6 bg-cream/10 rounded-2xl p-5">
              <div className="font-display font-bold text-cream text-xl mb-2">5 grams per week</div>
              <p className="text-cream/70 text-sm">The estimated quantity of microplastics the average person ingests — equivalent to one credit card in weight.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Solutions" title="What Actually Works on Plastic" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-forest text-base mb-2">{s.title}</h3>
                  <p className="text-bark/70 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
