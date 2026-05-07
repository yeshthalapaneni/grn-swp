import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import ChartCard from '../components/ChartCard';
import { perCapitaEmissions } from '../data/carbonData';

const alternativeModels = [
  { name: 'Circular Economy', desc: 'Design for disassembly, reuse, and remanufacturing. Products have no "end of life" — they return to the production system as inputs. EU Circular Economy Action Plan (2020) is the most ambitious implementation.' },
  { name: 'Doughnut Economics', thinker: 'Kate Raworth', desc: 'The economy should operate within a "doughnut" — a social foundation below which no one should fall, and an ecological ceiling above which humanity should not go. GDP maximisation replaces with meeting both.' },
  { name: 'Degrowth', desc: 'Planned reduction of economic throughput in high-income countries to return to ecological limits — while maintaining (or improving) wellbeing through redistribution and public services.' },
  { name: 'Steady-State Economics', thinker: 'Herman Daly', desc: 'An economy with stable population and capital stock — optimised for wellbeing, not growth. Resources consumed equal resources regenerated.' },
  { name: 'GPI & Happy Planet Index', desc: 'Alternative GDP replacements that measure genuine progress: health, education, equality, environmental sustainability — rather than raw consumption volume.' },
];

const tradeData = [
  { country: 'Bangladesh', gdpPerCap: 2700, pollutionExported: 88 },
  { country: 'Vietnam', gdpPerCap: 4100, pollutionExported: 72 },
  { country: 'Cambodia', gdpPerCap: 1700, pollutionExported: 65 },
  { country: 'India', gdpPerCap: 2200, pollutionExported: 55 },
  { country: 'Indonesia', gdpPerCap: 4600, pollutionExported: 48 },
  { country: 'UK', gdpPerCap: 46000, pollutionExported: 12 },
  { country: 'Germany', gdpPerCap: 52000, pollutionExported: 8 },
  { country: 'USA', gdpPerCap: 76000, pollutionExported: 6 },
];

export default function Economics() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-bark to-forest-dark text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Consumerism</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            The System That Demands You Buy More
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            Understanding why the problem isn't solved by individual choices — and what structural alternatives actually look like.
          </p>
        </div>
      </section>

      {/* Growth imperative */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Core Problem" title="The Growth Imperative" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              GDP — the dominant measure of economic success — requires that consumption constantly increase. An economy growing at 2% per year will double in size every 35 years, requiring twice the resources, twice the production, twice the waste. Not as a choice — as a structural requirement.
            </p>
            <p className="prose-green mt-4">
              Corporations face the same pressure from quarterly earnings reporting. A company that sells the same volume as last year is considered to be failing — regardless of whether it is meeting genuine needs. The imperative is not "meet needs"; it is "grow revenue."
            </p>
          </ScrollReveal>
          <PullQuote
            quote="An economy that doesn't grow is not in equilibrium — it's in trouble. We've built a system that can only function at accelerating speed."
            accent
          />
        </div>
      </section>

      {/* Externalized costs */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Market Failure" title="Externalised Costs — The Core Market Failure" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Externalities are costs of production that are not reflected in the market price — they are transferred to society, ecosystems, and future generations rather than borne by the producer or consumer.
            </p>
            <p className="prose-green mt-4">
              A £5 fast fashion T-shirt is only £5 because the producer does not pay for: the water pollution from textile dyes; the carbon emissions from shipping; the health costs to workers from chemical exposure; the landfill cost at end of life; the climate damage from associated emissions.
            </p>
          </ScrollReveal>
          <div className="mt-6 bg-surface rounded-2xl p-5 border border-bark/10">
            <h4 className="font-display font-semibold text-bark mb-4">True Cost of a £5 T-Shirt</h4>
            <div className="space-y-2">
              {[['Raw material (cotton)', '£0.80'], ['Labour (8p/hr Bangladesh)', '£0.40'], ['Manufacturing', '£0.60'], ['Shipping', '£0.20'], ['Retail margin', '£3.00'], ['EXTERNALISED: water pollution', '+£2.40'], ['EXTERNALISED: carbon emissions', '+£1.80'], ['EXTERNALISED: worker health costs', '+£0.90'], ['EXTERNALISED: end-of-life disposal', '+£0.60']].map(([item, cost]) => (
                <div key={item} className={`flex justify-between text-sm py-1.5 border-b border-bark/5 ${item.startsWith('EXTERNALISED') ? 'text-amber font-medium' : 'text-bark/70'}`}>
                  <span>{item}</span><span>{cost}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold text-bark pt-2">
                <span>True cost (estimated)</span><span>~£10.70</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advertising loop */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Subsidy" title="The Advertising-Consumption Loop" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              In most jurisdictions, advertising expenditure is fully tax-deductible as a business expense. This means the $1 trillion annual global advertising budget is effectively subsidised by governments — reducing the tax base while funding the manufacture of desire.
            </p>
            <p className="prose-green mt-4">
              The asymmetry is stark: $1 trillion per year constructing consumption desire, versus the comparatively trivial budgets of public health messaging, environmental education, and consumer rights organisations. The playing field is not level — it is engineered.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Shareholder primacy */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Corporate Governance" title="The Shareholder Primacy Problem" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Milton Friedman's 1970 doctrine holds that a corporation's only responsibility is to maximise shareholder returns. This principle — enshrined in law and practice across most market economies — structurally prevents corporations from voluntarily internalising the costs they impose on society and ecosystems.
            </p>
            <p className="prose-green mt-4">
              A CEO who voluntarily reduced company profits to remediate environmental damage would face removal by shareholders. The system is not populated by bad actors — it is designed to produce bad outcomes regardless of the intentions of the individuals within it.
            </p>
          </ScrollReveal>
          <PullQuote quote="The corporation has no conscience. It is structurally obligated to behave as a sociopath — pursuing profit without empathy, without regard for consequences beyond the balance sheet." />
        </div>
      </section>

      {/* Trade inequality */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Global Trade" title="The Pollution Haven Effect" />
          <ScrollReveal>
            <p className="prose-green mt-4 mb-8">
              Global trade enables rich-country consumers to benefit from cheap goods while exporting the environmental and human costs to poor countries. The "pollution haven hypothesis" describes how industries migrate to jurisdictions with weaker environmental regulations — and governments compete to attract them by weakening protections.
            </p>
          </ScrollReveal>
          <ChartCard title="Pollution Exported vs GDP Per Capita" description="Countries with lower GDP per capita bear disproportionately higher shares of pollution from global manufacturing." source="OECD Environment Outlook; World Bank">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={tradeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2D5016" strokeOpacity={0.1} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} unit="%" />
                <YAxis type="category" dataKey="country" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} width={80} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #2D5016', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}%`, 'Pollution share']} />
                <Bar dataKey="pollutionExported" name="Pollution absorbed %" radius={[0, 6, 6, 0]}>
                  {tradeData.map((d, i) => <Cell key={i} fill={d.gdpPerCap > 20000 ? '#4A7C2F' : '#C0392B'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Alternative models */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Alternatives" title="Beyond GDP: Other Economic Models" light />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {alternativeModels.map((m, i) => (
              <ScrollReveal key={m.name} delay={i * 0.1}>
                <div className="bg-cream/10 rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-cream text-base mb-1">{m.name}</h3>
                  {m.thinker && <p className="text-sage text-xs mb-2 font-semibold">{m.thinker}</p>}
                  <p className="text-cream/70 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
