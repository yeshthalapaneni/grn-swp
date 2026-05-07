import { Link } from 'react-router-dom';
import { Leaf, GraduationCap } from 'lucide-react';

const sections = [
  {
    heading: 'Consumerism',
    links: [
      { label: 'What Is Consumerism?', to: '/consumerism/what-is' },
      { label: 'Planned Obsolescence', to: '/consumerism/planned-obsolescence' },
      { label: 'Fast Fashion', to: '/consumerism/fast-fashion' },
      { label: 'Psychology', to: '/consumerism/psychology' },
      { label: 'Economics', to: '/consumerism/economics' },
    ],
  },
  {
    heading: 'Waste',
    links: [
      { label: 'Plastic Waste', to: '/waste/plastic' },
      { label: 'Food Waste', to: '/waste/food' },
      { label: 'E-Waste', to: '/waste/ewaste' },
      { label: 'Carbon & Climate', to: '/waste/carbon' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'Global Stats Dashboard', to: '/stats' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Our Team', to: '/team' },
      { label: 'Conclusion', to: '/conclusion' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-cream/10 rounded-xl flex items-center justify-center">
                <Leaf size={18} className="text-sage" />
              </div>
              <span className="font-display font-bold text-cream text-xl">GreenSwap</span>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              An educational platform exploring the roots of global consumerism, the scale of waste, and what a sustainable future could look like.
            </p>
            <div className="flex items-center gap-2 text-cream/60 text-xs">
              <GraduationCap size={14} />
              <span>VIT AP University Student Project — 2026</span>
            </div>
          </div>

          {/* Link sections */}
          {sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-display font-semibold text-cream/90 text-sm uppercase tracking-widest mb-4">
                {section.heading}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-cream/60 text-sm hover:text-cream transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-xs text-center md:text-left">
            © 2026 GreenSwap. A VIT AP University Student Project.
            Guided by <span className="text-cream/70 font-medium">Dr. Rajashree Naik</span>, Assistant Professor, VIT AP University.
          </p>
          <p className="text-cream/40 text-xs">
            All data is research-backed and provided for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
