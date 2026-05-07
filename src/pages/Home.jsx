import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Leaf, Recycle, Shirt, Cpu, Wheat, Globe, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import StatCard from '../components/StatCard';
import SectionHeader from '../components/SectionHeader';
import LeafParticles from '../components/LeafParticles';
import { heroStats } from '../data/stats';

const topics = [
  { icon: Globe, label: 'What Is Consumerism?', desc: 'Origins, history, and how it was engineered', to: '/consumerism/what-is', color: 'bg-forest/10 text-forest' },
  { icon: Cpu, label: 'Planned Obsolescence', desc: 'Products designed to fail and force upgrades', to: '/consumerism/planned-obsolescence', color: 'bg-amber/10 text-amber' },
  { icon: Shirt, label: 'Fast Fashion', desc: '52 micro-seasons, 92M tonnes of waste per year', to: '/consumerism/fast-fashion', color: 'bg-green/10 text-green' },
  { icon: Users, label: 'Psychology of Buying', desc: 'Biases, desires, and manufactured wants', to: '/consumerism/psychology', color: 'bg-forest/10 text-forest' },
  { icon: DollarSign, label: 'The Economic System', desc: 'Why growth demands you buy more', to: '/consumerism/economics', color: 'bg-amber/10 text-amber' },
  { icon: Recycle, label: 'Plastic Waste', desc: 'The 400M tonne crisis and the recycling myth', to: '/waste/plastic', color: 'bg-green/10 text-green' },
  { icon: Wheat, label: 'Food Waste', desc: '1 in 3 meals wasted while 733M go hungry', to: '/waste/food', color: 'bg-forest/10 text-forest' },
  { icon: BarChart2, label: 'Global Stats', desc: 'Interactive data dashboard', to: '/stats', color: 'bg-amber/10 text-amber' },
];

const whyMatters = [
  {
    icon: Leaf,
    title: 'Environment',
    color: 'bg-forest/10 text-forest',
    points: ['Plastic polluting every ocean and ecosystem', 'Food waste generating more GHG than most countries', 'Textile dyeing: world\'s 2nd largest water polluter', 'E-waste releasing toxins into soil and groundwater'],
  },
  {
    icon: DollarSign,
    title: 'Economy',
    color: 'bg-amber/10 text-amber',
    points: ['$1 trillion in recoverable e-waste value wasted yearly', '$1 trillion in global food waste annually', 'True product costs hidden from consumers', 'Planned obsolescence adds billions to household spending'],
  },
  {
    icon: Users,
    title: 'Human Rights',
    color: 'bg-green/10 text-green',
    points: ['Garment workers earning $95/month in hazardous conditions', 'Child labour in cobalt mines funding electronics', 'Communities in the Global South absorbing pollution costs', 'Fast fashion collapse killing 1,134 workers (Rana Plaza)'],
  },
];

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-forest via-forest-light to-green">
        <LeafParticles />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block text-sage text-xs font-sans font-semibold tracking-widest uppercase mb-6 bg-cream/10 px-4 py-1.5 rounded-full">
              A VIT AP University Educational Project
            </span>
            <h1 className="font-display font-bold text-cream text-4xl md:text-6xl lg:text-7xl leading-tight mb-6">
              The World is Drowning<br className="hidden md:block" /> in Waste.
              <span className="block text-sage mt-2">It's Time to Swap the Narrative.</span>
            </h1>
            <p className="text-cream/75 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              GreenSwap is an educational deep-dive into global consumerism, planned waste, and the systems that profit from both. Understand the crisis. Explore the solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/consumerism/what-is"
                className="btn-primary bg-cream text-forest hover:bg-cream/90 !text-base !px-8 !py-4">
                Explore the Crisis <ArrowRight size={18} />
              </Link>
              <Link to="/stats"
                className="btn-secondary border-cream/40 text-cream hover:bg-cream hover:text-forest !text-base !px-8 !py-4">
                View Global Stats <BarChart2 size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-cream to-transparent" />
      </section>

      {/* Stats counter */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal className="text-center mb-12">
            <p className="text-bark/50 text-sm font-sans font-semibold tracking-widest uppercase mb-2">The Scale of the Problem</p>
            <h2 className="font-display font-bold text-bark text-3xl md:text-4xl">By the Numbers</h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {heroStats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <StatCard {...s} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What We Cover */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Topics"
            title="What GreenSwap Covers"
            subtitle="From the psychology of desire to the politics of waste — a comprehensive look at the systems shaping our planet."
            center
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topics.map((t, i) => (
              <ScrollReveal key={t.label} delay={i * 0.07}>
                <Link to={t.to} className="group block bg-cream rounded-2xl p-5 shadow-soft hover:shadow-hover hover:-translate-y-1 transition-all duration-200">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${t.color}`}>
                    <t.icon size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-bark text-base mb-1 group-hover:text-forest transition-colors">{t.label}</h3>
                  <p className="text-bark/60 text-xs leading-relaxed">{t.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-24 px-4 bg-earthy relative overflow-hidden">
        <ScrollReveal className="max-w-3xl mx-auto text-center relative z-10">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase mb-4 text-forest/60">Our Mission</span>
          <h2 className="font-display font-bold text-bark text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
            Consumerism isn't a personal failing.<br className="hidden md:block" />
            <span className="text-forest"> It's a system designed to extract.</span>
          </h2>
          <p className="text-bark/70 text-lg leading-relaxed mb-8">
            GreenSwap exists to provide the context that advertising, fast fashion brands, and planned-obsolescence manufacturers don't want you to have. We trace the supply chains, follow the waste, and map the human cost — so you can see the full picture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/solutions" className="btn-primary">
              See What Works <ArrowRight size={16} />
            </Link>
            <Link to="/consumerism/economics" className="btn-secondary">
              Understand the System
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Why It Matters */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Stakes"
            title="Why It Matters"
            subtitle="The consequences of unchecked consumerism play out across three interconnected dimensions."
            center
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyMatters.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.12}>
                <div className="bg-surface rounded-2xl p-6 shadow-card h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-display font-bold text-bark text-xl mb-4">{item.title}</h3>
                  <ul className="space-y-2.5">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-bark/70 text-sm leading-relaxed">
                        <span className="text-forest mt-0.5 flex-shrink-0">✦</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-forest text-cream">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-cream text-3xl md:text-4xl mb-4">
            The knowledge exists.<br />The tools exist.
          </h2>
          <p className="text-cream/70 text-lg mb-8">
            What's missing is will. Start exploring — one page at a time.
          </p>
          <Link to="/consumerism/what-is" className="inline-flex items-center gap-2 bg-cream text-forest px-8 py-4 rounded-xl font-semibold text-base hover:bg-cream/90 transition-colors">
            Begin the Journey <ArrowRight size={18} />
          </Link>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
