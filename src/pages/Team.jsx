import { GraduationCap, BookOpen, Star } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';

const teamMembers = [
  { name: 'P Yukthasree', reg: '25BAP7009', initials: 'PY', role: 'Research & Content Strategy', desc: 'Led research on fast fashion, planned obsolescence, and consumer psychology. Coordinated the content architecture across all 14 pages.', color: 'bg-forest/10 text-forest' },
  { name: 'Upputuri Mugdha Manojna', reg: '25BAP7019', initials: 'UM', role: 'Data Analysis & Visualisation', desc: 'Curated all research-backed datasets, designed the statistics dashboard, and produced the data visualisation strategy across the platform.', color: 'bg-amber/10 text-amber' },
  { name: 'Yarra Karthik Nandan', reg: '25BAP6014', initials: 'YK', role: 'Design & Development', desc: 'Led front-end development, UI/UX design, and implementation of the interactive components, animations, and responsive layout system.', color: 'bg-green/10 text-green' },
];

export default function Team() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-forest to-green text-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 30% 70%, #9CAF88 0%, transparent 50%)' }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-cream/10 text-cream/80 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6">
            <GraduationCap size={14} />
            VIT AP University — 2026
          </div>
          <h1 className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl mb-4">
            The Minds Behind GreenSwap
          </h1>
          <p className="text-cream/70 text-lg max-w-2xl mx-auto">
            A student project born from curiosity about the systems that drive global consumerism — and the conviction that education can be a form of resistance.
          </p>
        </div>
      </section>

      {/* Mentor card */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal className="text-center mb-8">
            <p className="text-bark/50 text-xs font-semibold tracking-widest uppercase">Under the Guidance of</p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-gradient-to-br from-forest to-forest-dark rounded-3xl p-8 md:p-10 text-cream shadow-hover flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-cream/20 flex items-center justify-center flex-shrink-0">
                <span className="font-display font-bold text-cream text-2xl">RN</span>
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                  <Star size={14} className="text-sage fill-sage" />
                  <span className="text-sage text-xs font-semibold tracking-wide uppercase">Faculty Mentor</span>
                </div>
                <h2 className="font-display font-bold text-cream text-2xl md:text-3xl mb-1">Dr. Rajashree Naik</h2>
                <p className="text-cream/70 font-medium">Assistant Professor</p>
                <p className="text-cream/60 text-sm mt-1">VIT AP University</p>
                <p className="text-cream/60 text-sm mt-3 max-w-md leading-relaxed">
                  Provided academic guidance, research direction, and mentorship throughout this project — helping translate raw data into educational impact.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Team members */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <SectionHeader eyebrow="Students" title="The Project Team" center />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((m, i) => (
              <ScrollReveal key={m.reg} delay={i * 0.12}>
                <div className="bg-cream rounded-2xl p-6 shadow-card hover:shadow-hover transition-all hover:-translate-y-1 h-full flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 text-xl font-bold font-display ${m.color}`}>
                    {m.initials}
                  </div>
                  <h3 className="font-display font-bold text-bark text-lg mb-0.5">{m.name}</h3>
                  <p className="text-bark/50 text-xs font-mono mb-2">{m.reg}</p>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full mb-3 ${m.color}`}>{m.role}</span>
                  <p className="text-bark/65 text-sm leading-relaxed flex-1">{m.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission quote */}
      <section className="py-16 px-4 bg-cream">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <BookOpen size={36} className="text-forest/30 mx-auto mb-6" />
          <blockquote className="font-display italic text-2xl md:text-3xl text-bark leading-relaxed mb-6">
            "We didn't set out to write a website. We set out to understand why the world produces so much, wastes so much, and who really pays the price."
          </blockquote>
          <p className="text-bark/50 text-sm font-semibold tracking-wide">— GreenSwap Team, 2026</p>
        </ScrollReveal>
      </section>

      {/* VIT AP branding */}
      <section className="py-12 px-4 bg-surface">
        <ScrollReveal className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 bg-cream rounded-2xl px-6 py-4 shadow-soft">
            <GraduationCap size={28} className="text-forest" />
            <div className="text-left">
              <p className="font-display font-bold text-bark text-base">VIT AP University</p>
              <p className="text-bark/60 text-sm">Amaravati, Andhra Pradesh — Student Research Project, 2026</p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
