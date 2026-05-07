import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';
import ChartCard from '../components/ChartCard';
import { foodWasteByStage, foodWasteVsHunger, supplyChainSteps } from '../data/foodData';

const dateLabelGuide = [
  { label: 'Best Before', meaning: 'Quality indicator — safe to eat after this date', safe: true },
  { label: 'Use By', meaning: 'Genuine safety date — do not eat after this date', safe: false },
  { label: 'Display Until', meaning: 'Store management instruction — not for consumers', safe: true },
  { label: 'Sell By', meaning: 'Retailer guidance for stock management only', safe: true },
];

const solutions = [
  { name: 'Too Good To Go', desc: 'Surplus restaurant and cafe food sold at discount before closing. 100M+ meals saved across 17 countries.' },
  { name: 'Gleaning Networks', desc: 'Harvesting produce rejected by farmers due to cosmetic standards. Feeding people with food that would otherwise be ploughed in.' },
  { name: 'France Supermarket Law', desc: '2016 — supermarkets banned from destroying unsold food. Must donate to food banks or animal feed. Followed by Germany, Italy, and others.' },
  { name: 'South Korea Food Waste Charging', desc: 'Pay-as-you-throw system for food waste. Reduced food waste by 30% within 4 years.' },
  { name: 'Feedback Global', desc: 'Campaign organisation reducing waste across the food system — from farm to fork. Pushes for cosmetic standards reform.' },
  { name: 'Home Composting', desc: 'Diverts food waste from landfill — eliminating the methane production. Landfill food produces CH₄, 80× more potent than CO₂ over 20 years.' },
];

export default function FoodWaste() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-amber to-amber-dark text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-cream/70 text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Waste</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Feeding the Landfill:<br />The Food Waste Paradox
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl">
            We waste enough food to feed every hungry person twice over — while 733 million people go without. This is not scarcity. It's a system failure.
          </p>
        </div>
      </section>

      {/* Scale */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="The Paradox" title="The Scale of the Problem" />
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[['1/3', 'Of all food produced is wasted'], ['1.3B tonnes', 'Wasted globally per year'], ['733M', 'People go hungry daily'], ['$1 Trillion', 'Annual cost of food waste']].map(([v, l]) => (
              <ScrollReveal key={l}>
                <div className="bg-surface rounded-2xl p-5 text-center">
                  <div className="font-display font-bold text-amber text-2xl mb-1">{v}</div>
                  <div className="text-bark/65 text-xs leading-snug">{l}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ChartCard title="Food Wasted vs. Hungry Population (2000–2023)" description="Annual food waste in billion tonnes alongside the number of people experiencing hunger in millions. The gap represents a catastrophic system failure." source="FAO; UNEP Food Waste Index 2024">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={foodWasteVsHunger}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8B6914" strokeOpacity={0.1} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis yAxisId="l" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #8B6914', borderRadius: '8px', fontSize: '12px' }} />
                <Legend />
                <Area yAxisId="l" type="monotone" dataKey="wastedBillion" stroke="#8B6914" fill="#8B6914" fillOpacity={0.2} name="Food wasted (B tonnes)" />
                <Area yAxisId="r" type="monotone" dataKey="hungryMillion" stroke="#2D5016" fill="#2D5016" fillOpacity={0.15} name="Hungry people (millions)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Supply chain */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Supply Chain" title="Where Does Waste Actually Happen?" />
          <div className="mt-8 flex flex-wrap gap-2 items-center mb-10">
            {supplyChainSteps.map((s, i) => (
              <div key={s.label} className="flex items-center gap-1">
                <div className="bg-forest text-cream rounded-xl px-3 py-2 text-xs font-semibold">
                  {s.label} {s.waste && <span className="text-sage">({s.waste})</span>}
                </div>
                {i < supplyChainSteps.length - 1 && <ArrowRight size={12} className="text-bark/30" />}
              </div>
            ))}
          </div>
          <ChartCard title="Food Waste by Supply Stage — Developed vs. Developing World" description="Where in the supply chain waste occurs differs dramatically between contexts. Developed countries waste most at retail and consumer stage; developing countries lose more to storage and production infrastructure failures." source="FAO SAVE FOOD Initiative">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={foodWasteByStage}>
                <CartesianGrid strokeDasharray="3 3" stroke="#8B6914" strokeOpacity={0.1} />
                <XAxis dataKey="stage" tick={{ fontSize: 10, fill: '#1C1C1C', opacity: 0.6 }} />
                <YAxis tick={{ fontSize: 11, fill: '#1C1C1C', opacity: 0.6 }} unit="%" />
                <Tooltip contentStyle={{ background: '#F5F0E8', border: '1px solid #8B6914', borderRadius: '8px', fontSize: '12px' }} />
                <Legend />
                <Bar dataKey="developed" fill="#2D5016" name="Developed world" radius={[4, 4, 0, 0]} />
                <Bar dataKey="developing" fill="#8B6914" name="Developing world" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      {/* Cosmetic standards */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Retail Waste" title="The Cosmetic Standards Problem" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              Supermarkets reject 20–40% of produce for aesthetic reasons — shape, size, colour, uniformity. A forked carrot. A misshapen apple. A slightly curved courgette. Perfectly edible, perfectly nutritious — rejected because it doesn't conform to standards designed for visual appeal on supermarket shelves.
            </p>
            <p className="prose-green mt-4">
              The EU's "marketing standards" for fresh produce codify these cosmetic requirements in law — though a growing "wonky veg" movement is pushing back, and some UK supermarkets have introduced ugly produce ranges with mixed results.
            </p>
          </ScrollReveal>
          <PullQuote quote="A wonky carrot rejected by a supermarket doesn't stop being food. It just stops being visible — and then it becomes landfill." />
        </div>
      </section>

      {/* Date labels */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Consumer Confusion" title="Date Label Confusion — 20% of UK Household Food Waste" />
          <div className="mt-6 space-y-3">
            {dateLabelGuide.map((d) => (
              <ScrollReveal key={d.label}>
                <div className={`flex gap-4 rounded-xl p-4 items-start ${d.safe ? 'bg-forest/5 border border-forest/15' : 'bg-amber/5 border border-amber/20'}`}>
                  <span className={`font-bold text-sm px-2 py-1 rounded-lg flex-shrink-0 ${d.safe ? 'bg-forest/10 text-forest' : 'bg-amber/20 text-amber'}`}>{d.label}</span>
                  <p className="text-bark/75 text-sm leading-relaxed self-center">{d.meaning}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <p className="prose-green mt-6 text-sm">
              Research shows 20% of household food waste in the UK is caused by confusion over date labels. The food industry has little incentive to clarify — misunderstood "best before" dates drive repurchasing. Standardising labels is a proven intervention requiring only regulatory will.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Environmental math */}
      <section className="py-16 px-4 bg-forest text-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Environment" title="The Environmental Mathematics of Food Waste" light />
          <ScrollReveal>
            <div className="mt-6 space-y-3">
              {[
                ['70%', 'Of global freshwater is used in food production — food waste wastes all embedded water, land, energy, and labour'],
                ['8–10%', 'Of global GHG emissions attributable to food waste — comparable to the entire EU\'s annual emissions'],
                ['80×', 'More potent than CO₂ — methane from landfill food waste over 20 years'],
                ['26%', 'Of global GHG emissions from agriculture — food waste multiplies this damage'],
              ].map(([v, d]) => (
                <div key={v} className="flex gap-4 bg-cream/10 rounded-xl p-4">
                  <span className="font-display font-bold text-sage text-xl w-16 flex-shrink-0">{v}</span>
                  <p className="text-cream/75 text-sm self-center">{d}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Solutions" title="From Farm to Fork — What Works" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-amber text-base mb-2">{s.name}</h3>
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
