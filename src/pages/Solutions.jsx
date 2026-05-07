import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import PullQuote from '../components/PullQuote';

const policySolutions = [
  { title: 'Extended Producer Responsibility (EPR)', region: 'EU, France, Canada', desc: 'Producers bear the financial cost of end-of-life management for their products. Creates direct incentive to design for recyclability and durability. EU EPR for packaging has achieved 60–70% collection rates.' },
  { title: 'Plastic Taxes', region: 'UK (2022)', desc: 'UK Plastic Packaging Tax charges £210/tonne on packaging with <30% recycled content. In Year 1: 67% increase in use of recycled plastic by manufacturers. Low-cost intervention with direct market effect.' },
  { title: 'Right to Repair', region: 'EU (2024)', desc: '10-category Right to Repair law: manufacturers must supply spare parts for 5–10 years, cannot use software locks to prevent independent repair. Estimated to prevent 35 million tonnes of waste by 2030.' },
  { title: 'Carbon Pricing', region: 'EU, Canada, 70+ countries', desc: 'Putting a price on emissions creates incentive to decarbonise at lowest cost. EU ETS covers 40% of EU emissions; carbon price drove coal exit faster than any regulation. Needs to be $100–200/tonne to be effective.' },
  { title: 'Advertising Restrictions', region: 'France (2024)', desc: 'France banned advertising for fast fashion items from brands above production thresholds, with mandatory sustainability disclosures. First such legislation globally.' },
  { title: 'Anti-Food Waste Laws', region: 'France, Germany, Italy', desc: 'France\'s 2016 law banning supermarket food destruction — must donate to food banks. 4 years later: 35% reduction in retail food waste. Now being adopted across EU.' },
];

const businessModels = [
  { title: 'Circular Economy Design', desc: 'Products designed for disassembly, repair, and material recovery. Michelin\'s per-kilometre tyre leasing — they own the tyres, so durability is profitable for them.' },
  { title: 'Patagonia\'s Worn Wear', desc: 'Repair programme, second-hand sales, and a buyback guarantee. Patagonia repairs 100,000+ garments/year. Its "Don\'t buy this jacket" campaign was both ethical and commercially successful.' },
  { title: 'Interface Carpet', desc: 'Closed-loop take-back system — old carpet tiles become new carpet tiles. Zero-waste manufacturing goal. Proof that circular business models work at scale in heavy industry.' },
  { title: 'Product-as-a-Service', desc: 'Selling outcomes rather than objects. Customers pay per use; manufacturers retain ownership. Creates incentive to make products last. Growing in enterprise equipment, lighting, and mobility.' },
];

const highImpact = [
  { action: 'Shift to plant-rich diet', impact: 'High', detail: 'Reducing beef consumption alone cuts food-related emissions by 40–50%', category: 'Diet' },
  { action: 'Avoid one long-haul flight per year', impact: 'High', detail: 'One return transatlantic flight = 3+ months of other lifestyle emissions', category: 'Travel' },
  { action: 'Live car-free or EV', impact: 'High', detail: 'Eliminating a petrol car saves 2.4 tonnes CO₂/year on average', category: 'Transport' },
  { action: 'Switch to renewable energy at home', impact: 'High', detail: 'Home energy is typically 20–30% of household carbon footprint', category: 'Energy' },
  { action: 'Buy secondhand clothing', impact: 'Medium', detail: 'Extends garment life, avoids manufacturing emissions and water use', category: 'Fashion' },
  { action: 'Repair rather than replace electronics', impact: 'Medium', detail: 'Manufacturing dominates lifecycle emissions — extending use is the biggest lever', category: 'Tech' },
  { action: 'Reduce food waste', impact: 'Medium', detail: '20% reduction in household food waste saves ~200kg CO₂/year', category: 'Food' },
  { action: 'Vote, campaign, and advocate', impact: 'Systemic', detail: 'Political engagement has 100–1000× greater emissions impact than lifestyle changes alone', category: 'Political' },
];

const techSolutions = [
  { title: 'Biodegradable Materials', desc: 'Seaweed packaging, mycelium foam, PHA bioplastics — genuine biodegradable alternatives where plastic is genuinely necessary.' },
  { title: 'Precision Fermentation', desc: 'Producing proteins, fats, and flavours via fermentation without livestock. Dramatically lower land, water, and emissions use.' },
  { title: 'AI Demand Forecasting', desc: 'Reducing overproduction in retail and food by predicting demand more accurately. Walmart and M&S report 30–40% waste reduction from AI forecasting.' },
  { title: 'Blockchain Supply Chain', desc: 'Verifiable provenance tracking — allowing genuine accountability for environmental and labour standards, not just certification theatre.' },
];

const impactColors = { High: 'bg-forest/10 text-forest', Medium: 'bg-amber/10 text-amber', Systemic: 'bg-green/10 text-green' };

export default function Solutions() {
  return (
    <PageTransition>
      <section className="py-20 px-4 bg-gradient-to-br from-forest to-green text-cream">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-sage text-xs font-semibold tracking-widest uppercase mb-4 bg-cream/10 px-4 py-1.5 rounded-full">Solutions</span>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            From Crisis to Circular:<br />What Actually Works
          </h1>
          <p className="text-cream/75 text-lg max-w-2xl">
            The solutions exist. Most have been demonstrated at scale. What they require is political will, corporate accountability, and cultural change — in that order of importance.
          </p>
        </div>
      </section>

      {/* Individual action framing */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="The Framework" title="Why Individual Action Alone Isn't Enough — But Still Matters" />
          <ScrollReveal>
            <p className="prose-green mt-4">
              The "personal carbon footprint" was invented by BP. The "Keep America Beautiful" anti-litter campaign was funded by beverage companies to shift responsibility for packaging waste onto consumers. Individual action has been systematically framed as the solution — because systemic change would threaten the business model.
            </p>
            <p className="prose-green mt-4">
              This doesn't mean individual choices are meaningless — they contribute to cultural norms, market signals, and democratic legitimacy. But research is unambiguous: political engagement, corporate accountability campaigns, and systemic policy change have orders-of-magnitude greater impact than any consumer choice.
            </p>
          </ScrollReveal>
          <PullQuote quote="Individual action matters. System change matters more. The most powerful individual action is political engagement." accent />
        </div>
      </section>

      {/* Policy solutions */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <SectionHeader eyebrow="Policy" title="Policy Solutions That Have Worked" subtitle="These are not theoretical — each has been implemented and shown results at national scale." center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {policySolutions.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.09}>
                <div className="bg-cream rounded-2xl p-5 h-full shadow-soft hover:shadow-card transition-shadow">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <h3 className="font-display font-bold text-bark text-base">{p.title}</h3>
                    <span className="text-xs font-semibold bg-forest/10 text-forest px-2 py-1 rounded-lg flex-shrink-0">{p.region}</span>
                  </div>
                  <p className="text-bark/70 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Business models */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Business Models" title="Circular Business Models in Practice" center />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {businessModels.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.1}>
                <div className="bg-surface rounded-2xl p-5 h-full">
                  <h3 className="font-display font-bold text-forest text-base mb-2">{b.title}</h3>
                  <p className="text-bark/70 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Technology" title="Technological Solutions" center />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {techSolutions.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 0.1}>
                <div className="bg-cream rounded-xl p-4">
                  <h4 className="font-display font-bold text-bark text-sm mb-1.5">{t.title}</h4>
                  <p className="text-bark/65 text-sm leading-relaxed">{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community solutions */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <SectionHeader eyebrow="Community" title="Community & Cultural Solutions" />
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
            {['Repair Cafes (2,500+ globally)', 'Library of Things — tool sharing', 'Clothing swap events', 'Community composting', 'Buy Nothing groups', 'Local food growing cooperatives'].map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.07}>
                <div className="bg-surface rounded-xl p-4 text-center">
                  <CheckCircle2 size={16} className="text-forest mx-auto mb-2" />
                  <p className="text-bark/80 text-xs leading-snug">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you can do - ranked */}
      <section className="py-20 px-4 bg-forest text-cream">
        <div className="max-w-4xl mx-auto">
          <SectionHeader eyebrow="Individual Action" title="What You Can Do — Ranked by Impact" light />
          <div className="mt-8 space-y-2">
            {highImpact.map((a, i) => (
              <ScrollReveal key={a.action} delay={i * 0.06}>
                <div className="flex items-start gap-3 bg-cream/10 rounded-xl px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0 mt-0.5 ${impactColors[a.impact]}`}>{a.impact}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-cream text-sm">{a.action}</p>
                      <span className="text-xs text-cream/40 bg-cream/10 px-2 py-0.5 rounded-full">{a.category}</span>
                    </div>
                    <p className="text-cream/60 text-xs mt-0.5">{a.detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-cream">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-bark text-3xl mb-4">Ready to understand the full picture?</h2>
          <p className="text-bark/65 mb-8">Explore the crisis across all 14 pages — from the psychology of desire to the economics of waste.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/conclusion" className="btn-primary">
              Final Conclusions <ArrowRight size={16} />
            </Link>
            <Link to="/stats" className="btn-secondary">
              Global Stats
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
