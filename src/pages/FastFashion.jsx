import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import Timeline from '../components/Timeline';
import ChartCard from '../components/ChartCard';
import { fashionProduction, fashionTimeline, waterUsage } from '../data/fashionData';

const envFacts = [
  { stat: '93B m³', label: 'Water used annually', detail: 'Enough to meet 5 million people\'s needs for 30 years' },
  { stat: '2,700L', label: 'Water per T-shirt', detail: 'Equivalent to 2.5 years of drinking water for one person' },
  { stat: '500K tonnes', label: 'Microplastics from laundry', detail: 'Released into oceans annually from washing synthetic clothing' },
  { stat: '85%', label: 'Textiles to landfill', detail: 'End up incinerated or landfilled — polyester takes 200+ years to decompose' },
];

const pipelineSteps = [
  { label: 'Design', color: 'bg-forest' },
  { label: 'Raw Materials', color: 'bg-forest-light' },
  { label: 'Manufacturing', color: 'bg-green' },
  { label: 'Shipping', color: 'bg-amber' },
  { label: 'Store', color: 'bg-amber-light' },
  { label: 'Consumer', color: 'bg-moss' },
  { label: 'Landfill', color: 'bg-earth' },
];

const alternatives = [
  { title: 'Slow Fashion', desc: 'Fewer, better-made items. Cost per wear drops as quality rises. A £100 jacket worn 200 times costs 50p per wear — a £10 shirt worn 5 times costs £2.' },
  { title: 'Second-Hand Platforms', desc: 'Vinted, Depop, ThredUp — extending garment life by 9 months reduces carbon, water, and waste footprints by 20–30%.' },
  { title: 'Capsule Wardrobe', desc: '30–40 versatile pieces that mix and match. Eliminates "nothing to wear" while dramatically reducing purchasing volume.' },
  { title: 'Clothing Swaps', desc: 'Community clothing swap events — free refreshment of wardrobe without new production. Growing rapidly in universities and communities.' },
  { title: 'Repair & Mend', desc: 'Darning, tailoring, patch culture. The Visible Mending movement reclaims repair as craft rather than necessity.' },
];

export default function FastFashion() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-amber to-amber-dark text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-cream/70 text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Consumerism</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Fast Fashion:<br />The Industry That Wears You Out
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl">
            52 micro-seasons per year. 10,000 new products daily. 1,134 workers killed in a single building collapse. The true cost of cheap clothing.
          </p>
        </div>
      </section>

      {/* What is it */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Definition" title="What Is Fast Fashion?" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Fast fashion is the high-volume, low-cost business model of producing large quantities of trend-replicating clothing at speed. It differs from traditional fashion not just in price but in <em>volume and velocity</em>: where traditional fashion operated on two seasons (spring/summer and autumn/winter), fast fashion runs on 52 micro-seasons — a new collection every week.
            </p>
          </ScrollReveal>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[['Zara', '24 collections/year'], ['H&M', '12–16 collections/year'], ['Forever 21', '35,000 SKUs/year'], ['Shein', '6,000–10,000 SKUs/day']].map(([brand, stat]) => (
              <ScrollReveal key={brand}>
                <div className="bg-surface rounded-xl p-4 text-center">
                  <div className="font-display font-bold text-amber text-lg">{brand}</div>
                  <div className="text-bark/65 text-xs mt-1">{stat}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <PullQuote quote="It's not fashion. It's an extraction machine wearing the costume of fashion." />
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Timeline" title="The Acceleration of Fashion" center />
          <div className="mt-12">
            <Timeline events={fashionTimeline} />
          </div>
        </div>
      </section>

      {/* Environment */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Environment" title="The Environmental Cost" />
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {envFacts.map((f, i) => (
              <ScrollReveal key={f.label} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-5 text-center h-full">
                  <div className="font-display font-bold text-forest text-2xl mb-1">{f.stat}</div>
                  <div className="font-semibold text-bark text-sm mb-2">{f.label}</div>
                  <p className="text-bark/60 text-xs leading-snug">{f.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ChartCard
            title="Global Fast Fashion Production Volume 2000–2023"
            description="Billions of garment units produced globally. Production roughly doubled in 15 years before COVID disruption."
            source="McKinsey Fashion on Climate; Ellen MacArthur Foundation"
          >
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={fashionProduction}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8B6914" strokeOpacity={0.15} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #8B6914', borderRadius: '8px', fontSize: '12px' }} formatter={(v) => [`${v}B units`, 'Garments']} />
                <Area type="monotone" dataKey="billion_units" stroke="#8B6914" fill="#8B6914" fillOpacity={0.2} name="Billion garments" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Human cost */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Human Cost" title="Who Really Pays for Cheap Clothing?" light />
          <ScrollReveal>
            <p className="text-cream/75 mt-4 leading-relaxed">
              A $5 T-shirt is only possible because the human and environmental costs have been transferred to others — factory workers in Bangladesh, cotton farmers in Uzbekistan, communities living next to dye factories in Cambodia.
            </p>
            <div className="mt-6 space-y-4">
              {[
                ['$95/month', 'Average garment worker wage in Bangladesh — for 14–16 hour days, 6 days/week'],
                ['1,134 killed', 'Rana Plaza collapse (2013) — safety warnings were ignored the morning of the collapse'],
                ['Child labour', 'Cotton fields in Uzbekistan and India; sequin-beading in Indian cottage industries by children'],
                ['Chemical exposure', 'Textile workers exposed to azo dyes, formaldehyde, and heavy metals without adequate protection'],
              ].map(([stat, desc]) => (
                <div key={stat} className="bg-cream/10 rounded-xl p-4 flex gap-4">
                  <span className="font-display font-bold text-sage text-lg flex-shrink-0 w-28 text-right">{stat}</span>
                  <p className="text-cream/75 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <PullQuote
            quote="When a building's safety warnings are ignored because delivery deadlines matter more than lives, you understand what the fashion industry actually values."
            accent={false}
          />
        </div>
      </section>

      {/* Waste pipeline */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Supply Chain" title="The Waste Pipeline" />
          <ScrollReveal>
            <div className="mt-8 flex flex-wrap gap-0 items-center">
              {pipelineSteps.map((s, i) => (
                <div key={s.label} className="flex items-center">
                  <div className={`${s.color} text-cream text-xs font-semibold px-3 py-2 rounded-lg`}>{s.label}</div>
                  {i < pipelineSteps.length - 1 && <ArrowRight size={14} className="text-bark/30 mx-1 flex-shrink-0" />}
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-bark/70 text-sm">
              <p>The average fast fashion garment is worn just <strong className="text-bark">7–10 times</strong> before being discarded. In the UK alone, 300,000 tonnes of clothing are sent to landfill annually.</p>
              <p>The Atacama Desert in Chile has become one of the most visible symbols of fast fashion's waste — a landscape of discarded clothing, much of it unsold stock from Western retailers, stretching across hundreds of kilometres and visible from satellite imagery.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Greenwashing */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Greenwashing" title="When 'Sustainable' Isn't" />
          <ScrollReveal>
            <div className="mt-6 space-y-4">
              {[
                ['H&M Conscious Collection', '"Made with organic cotton." Requires same water as conventional. No reduction in production volume — more items, just marketed differently.'],
                ['Recycled Polyester', 'Uses PET bottles — sounds circular. Still sheds microplastics on every wash. Not a solution, a marketing reframe.'],
                ['"Carbon Neutral" Shipping', 'Carbon offset purchases — mostly tree-planting schemes with 40–80% failure rates. Emissions still occur.'],
                ['Take-Back Schemes', 'Zara and H&M collect old clothes. Investigation found most is landfilled or incinerated, not recycled.'],
              ].map(([title, desc]) => (
                <div key={title} className="flex gap-3 bg-cream rounded-xl p-4">
                  <span className="text-amber font-bold flex-shrink-0 text-lg">⚠</span>
                  <div>
                    <h4 className="font-semibold text-bark text-sm mb-1">{title}</h4>
                    <p className="text-bark/65 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Alternatives */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Solutions" title="What Actually Works" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {alternatives.map((a, i) => (
              <ScrollReveal key={a.title} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-forest text-base mb-2">{a.title}</h3>
                  <p className="text-bark/70 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
