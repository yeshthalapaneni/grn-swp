import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import ChartCard from '../components/ChartCard';
import { ewasteGeneration, ewasteByRegion, carbonComparison, phoneElements } from '../data/ewasteData';

const elementColors = {
  valuable: 'bg-forest/15 text-forest border border-forest/20',
  rare: 'bg-green/15 text-green border border-green/20',
  conflict: 'bg-amber/15 text-amber border border-amber/20',
  toxic: 'bg-red-500/10 text-red-700 border border-red-200',
};

const solutions = [
  { title: 'EU WEEE Directive', desc: 'Producers must take back and responsibly recycle electronic equipment. Has increased formal recycling rates, though enforcement gaps remain.' },
  { title: 'Fairphone', desc: 'The modular, repairable smartphone — proof of concept that different design is possible. Replaceable batteries, accessible screws, transparent supply chain.' },
  { title: 'Software Longevity', desc: 'Google committed to 7 years of OS updates for Pixel 8. Extended software support directly extends hardware life — reducing e-waste.' },
  { title: 'Urban Mining', desc: 'Recovering gold, silver, copper from e-waste is profitable at scale. $62.5B in recoverable materials was discarded in 2023.' },
];

export default function EWaste() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-bark to-forest-dark text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Waste</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            The Toxic Tide:<br />Electronics Waste and the Global Dump
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            62 million tonnes in 2023. The fastest-growing solid waste stream in the world. Only 22% formally recycled.
          </p>
        </div>
      </section>

      {/* Scale */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Scale" title="The World's Fastest-Growing Waste Stream" />
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[['62M tonnes', 'E-waste in 2023'], ['22.3%', 'Formally recycled'], ['$62.5B', 'Recoverable value discarded'], ['82M tonnes', 'Projected by 2030']].map(([v, l]) => (
              <ScrollReveal key={l}>
                <div className="bg-surface rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-bark text-xl mb-1">{v}</div>
                  <div className="text-bark/60 text-xs">{l}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ChartCard title="E-Waste Generation 2010–2030 (Million Tonnes)" description="Actual generation (2010–2023) and projected trajectory. The dotted section shows where we're heading at current rates." source="Global E-Waste Monitor 2024">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={ewasteGeneration}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}M tonnes`]} />
                <Line type="monotone" dataKey="million_tonnes" stroke="#2D5016" strokeWidth={2.5} dot={false} name="Million tonnes" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* What's inside */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-4xl mx-auto">
          <SectionHeader eyebrow="Material Composition" title="What's Inside Your Smartphone" subtitle="A single smartphone contains 60+ elements from across the periodic table — valuable, rare, conflict-sourced, and toxic." />
          <div className="mt-8 flex flex-wrap gap-2">
            {phoneElements.map((e) => (
              <ScrollReveal key={e.symbol}>
                <div className={`rounded-xl px-3 py-2 text-center min-w-[70px] ${elementColors[e.category]}`}>
                  <div className="font-bold text-sm">{e.symbol}</div>
                  <div className="text-xs opacity-75">{e.name}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="mt-6 flex flex-wrap gap-3">
              {Object.entries({ valuable: 'Valuable — recoverable profit', rare: 'Rare earth elements', conflict: 'Conflict minerals', toxic: 'Toxic hazards' }).map(([k, l]) => (
                <div key={k} className={`text-xs px-3 py-1.5 rounded-lg ${elementColors[k]}`}>{l}</div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Toxic consequences */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Human Cost" title="The Toxic Consequences of Informal Recycling" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              E-waste is often exported from wealthy countries to developing nations — mislabelled as "second-hand goods" or "charitable donations." There, informal workers — often including children — disassemble electronics by hand or burn cables to extract copper, releasing dioxins, furans, and heavy metals.
            </p>
          </ScrollReveal>
          <div className="mt-6 space-y-4">
            {[
              ['Agbogbloshie, Ghana', 'One of the world\'s largest e-waste dumps. Workers burn cables for copper in open fires. Soil lead levels 45× the safe limit. Many workers are children. Life expectancy is severely reduced.'],
              ['Guiyu, China', '80% of residents suffer skin disorders or respiratory illness. Groundwater contaminated with heavy metals. Local children have dramatically elevated blood lead levels.'],
              ['The Basel Convention', 'The international treaty meant to prevent illegal e-waste dumping. Largely unenforced. 2022: 78 countries documented illegal e-waste shipments.'],
            ].map(([place, desc]) => (
              <ScrollReveal key={place}>
                <div className="bg-surface rounded-xl p-4 border-l-4 border-amber/50">
                  <h4 className="font-display font-bold text-bark text-sm mb-2">{place}</h4>
                  <p className="text-bark/70 text-sm leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <PullQuote quote="The global North's convenience is built on the Global South's contamination. Our discarded devices are someone else's cancer." accent />
        </div>
      </section>

      {/* Conflict minerals */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Supply Chain" title="Conflict Minerals & Supply Chain Violence" />
          <ScrollReveal>
            <div className="space-y-3 mt-6">
              {[
                ['Cobalt', '70% from DRC', 'Often mined by children in unsafe artisanal mines. Funds armed groups in eastern DRC.'],
                ['Coltan', 'DRC, Rwanda', 'Mined in conflict zones. Tantalum from coltan used in virtually every capacitor — every phone, laptop, camera.'],
                ['Tin, Tungsten, Tantalum, Gold (3TG)', 'Multiple conflict zones', 'Dodd-Frank Act (US) requires companies to report conflict mineral sourcing — compliance is largely checkbox-ticking.'],
              ].map(([mineral, source, desc]) => (
                <div key={mineral} className="bg-cream rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-bark text-sm">{mineral}</span>
                    <span className="text-xs text-amber font-medium bg-amber/10 px-2 py-0.5 rounded-full">{source}</span>
                  </div>
                  <p className="text-bark/70 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Carbon comparison */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Carbon Cost" title="New Device vs. Extending the Life of Your Current One" />
          <ChartCard title="Carbon Footprint: New Device vs. 3–5 Year Extension (kg CO₂)" description="Manufacturing a new device carries a significant carbon cost. Extending the life of an existing device is dramatically more efficient." source="Carbon Trust; Fairphone Life Cycle Analysis">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={carbonComparison} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis type="category" dataKey="scenario" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} width={120} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v} kg CO₂`]} />
                <Bar dataKey="kg_co2" name="kg CO₂" radius={[0, 6, 6, 0]}>
                  {carbonComparison.map((d, i) => (
                    <Cell key={i} fill={d.scenario.includes('Year') || d.scenario.includes('+') ? '#2D5016' : '#C0392B'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Solutions" title="What Works on E-Waste" light />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="bg-cream/10 rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-cream text-base mb-2">{s.title}</h3>
                  <p className="text-cream/70 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
