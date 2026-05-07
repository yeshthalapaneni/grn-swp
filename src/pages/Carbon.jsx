import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import ChartCard from '../components/ChartCard';
import { emissionsBySector, perCapitaEmissions, co2Concentration, consumptionChoices, climateVulnerability } from '../data/carbonData';

const tippingPoints = [
  { point: 'Arctic Sea Ice Loss', threshold: '~1.5°C', consequence: 'Accelerates warming by reducing Earth\'s reflectivity (albedo). Feedback loop with no reversal.' },
  { point: 'Greenland Ice Sheet', threshold: '~1.5–2°C', consequence: '7 metres of sea level rise if fully melted. Process takes centuries but is irreversible once begun.' },
  { point: 'Amazon Dieback', threshold: '~3–4°C / deforestation', consequence: 'The Amazon transitions from carbon sink to carbon source — 90Gt CO₂ released over decades.' },
  { point: 'Permafrost Melt', threshold: '~1.5°C', consequence: 'Releases methane and CO₂ trapped for millennia. Potential to add 1°C to global temperatures independently.' },
];

const solutions = [
  { title: 'Carbon Pricing (EU ETS)', desc: 'The EU Emissions Trading System covers 40% of EU emissions. Carbon price hit €100/tonne in 2023, driving coal exit. Canada\'s carbon tax reduced emissions by ~9M tonnes/year.' },
  { title: 'Renewable Energy Transition', desc: 'Solar and wind are now cheapest electricity sources in most markets. 2023: renewables provided 30% of global electricity. Barriers are grid integration, storage, and political will — not economics.' },
  { title: 'Nature-Based Solutions', desc: 'Protecting and restoring forests, wetlands, and soil can sequester 10–13Gt CO₂/year — about 30% of current emissions. Requires land tenure and community rights to work.' },
  { title: 'Dietary Shift', desc: 'Shifting to plant-rich diet reduces food-related emissions by 50–73%. Single highest-impact individual lifestyle change. Does not require veganism — reducing beef is the key lever.' },
  { title: 'Political Engagement', desc: 'Research consistently shows political engagement — voting, advocacy, organising — has 100–1000× greater impact on emissions than individual consumption changes.' },
];

export default function Carbon() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-bark to-forest text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Waste</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            The Invisible Waste:<br />Carbon Emissions and the Climate Bill
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            Household consumption drives ~60% of global GHG emissions. And the "personal carbon footprint" was invented by BP.
          </p>
        </div>
      </section>

      {/* Consumption-carbon link */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="The Connection" title="Consumption & Carbon — The Direct Link" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <ChartCard title="Global GHG Emissions by Sector" description="Percentage of total emissions per sector. Energy production dominates, followed by industry and agriculture." source="IPCC AR6 2023">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={emissionsBySector} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90}>
                    {emissionsBySector.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Atmospheric CO₂ 1960–2023 (ppm)" description="The unbroken rise in atmospheric CO₂. 420ppm is 50% higher than pre-industrial levels." source="NOAA Mauna Loa Observatory">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={co2Concentration}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                  <XAxis dataKey="year" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} />
                  <YAxis domain={[310, 430]} tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} />
                  <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v} ppm`]} />
                  <Line type="monotone" dataKey="ppm" stroke="#2D5016" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>
      </section>

      {/* Per capita */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Inequality" title="Per-Capita Emissions: The Consumption Gap" subtitle="The global fair share to meet Paris Agreement targets is ~2 tonnes per person. Most wealthy-country citizens are 5–10× over." />
          <ChartCard title="CO₂ Per Capita by Country (Tonnes/Year)" description="Red = significantly above Paris-compatible fair share. Green = at or near fair share. The richest 10% of the world emit ~50% of global CO₂." source="Our World in Data; Global Carbon Project 2023">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={perCapitaEmissions} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis type="category" dataKey="country" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} width={70} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}t CO₂`]} />
                <Bar dataKey="tonnes" name="Tonnes CO₂" radius={[0, 6, 6, 0]}>
                  {perCapitaEmissions.map((d, i) => (
                    <Cell key={i} fill={d.tonnes > 10 ? '#C0392B' : d.tonnes > 5 ? '#8B6914' : '#2D5016'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Consumption choices */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Individual Impact" title="Carbon Cost of Specific Choices" />
          <div className="mt-6 space-y-2">
            {consumptionChoices.map((c, i) => (
              <ScrollReveal key={c.choice} delay={i * 0.06}>
                <div className="flex items-center gap-3 bg-surface rounded-xl px-4 py-3">
                  <span className="text-bark/60 text-xs w-52 flex-shrink-0">{c.choice}</span>
                  <div className="flex-1 bg-cream rounded-full h-2 overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (c.kg_co2 / 6000) * 100)}%`, backgroundColor: c.kg_co2 > 2000 ? '#C0392B' : c.kg_co2 > 500 ? '#8B6914' : '#2D5016' }} />
                  </div>
                  <span className="text-bark font-semibold text-sm w-24 text-right flex-shrink-0">{c.kg_co2.toLocaleString()} kg</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Carbon footprint myth */}
      <section className="py-16 px-4 bg-forest text-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Shell Game" title="Corporate Carbon Accounting — and the BP Invention" light />
          <ScrollReveal>
            <p className="text-cream/75 mt-4 leading-relaxed">
              The concept of the "personal carbon footprint" was popularised — and its calculator created — by BP's PR agency in 2004. The goal was to shift public discourse from systemic change (regulating oil companies) to individual behaviour (what you eat, how you travel). It succeeded.
            </p>
            <div className="mt-6 space-y-3">
              {[
                ['Scope 1', 'Direct emissions from company operations — what corporations report most willingly'],
                ['Scope 2', 'Indirect emissions from purchased energy — often underreported'],
                ['Scope 3', 'All other value chain emissions — typically 70–90% of total footprint, least reported'],
                ['Net Zero by 2050', 'Most pledges are Scope 1 & 2 only, exclude Scope 3, rely on unproven carbon capture, and set targets 30 years away with no binding milestones'],
              ].map(([label, desc]) => (
                <div key={label} className="bg-cream/10 rounded-xl p-3 flex gap-3">
                  <span className="font-bold text-sage text-sm flex-shrink-0 w-20">{label}</span>
                  <p className="text-cream/70 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <PullQuote quote="When a company's 'net zero' pledge excludes the 85% of emissions in its supply chain, it's not a climate commitment. It's a press release." />
        </div>
      </section>

      {/* Climate justice */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Climate Justice" title="Who Pays? — Those Who Emit Least" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Countries that contribute least to cumulative emissions face the most severe consequences of climate change. Bangladesh emits 0.6 tonnes per capita but faces existential flooding. Pacific island nations approaching uninhabitability contributed a rounding error to historical emissions. Sub-Saharan Africa — responsible for 4% of cumulative emissions — faces severe drought intensification.
            </p>
            <p className="prose-green mt-4">
              The "Loss and Damage" fund — established at COP27 in 2022 — represents a partial acknowledgement of this injustice. Initial pledges of $700M represent a fraction of the estimated $400B/year needed by 2030 for adaptation in vulnerable countries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Tipping points */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="What the Science Says" title="Tipping Points: Where Irreversibility Begins" />
          <div className="mt-6 space-y-4">
            {tippingPoints.map((t, i) => (
              <ScrollReveal key={t.point} delay={i * 0.1}>
                <div className="bg-surface rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-display font-bold text-bark text-sm">{t.point}</h4>
                    <span className="text-xs bg-amber/15 text-amber px-2 py-0.5 rounded-full font-semibold">{t.threshold}</span>
                  </div>
                  <p className="text-bark/70 text-sm leading-relaxed">{t.consequence}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Solutions" title="What the Science Says Will Work" light />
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
