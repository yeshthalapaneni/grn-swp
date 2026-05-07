import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const consumerismLinks = [
  { label: 'What Is Consumerism?', to: '/consumerism/what-is' },
  { label: 'Planned Obsolescence', to: '/consumerism/planned-obsolescence' },
  { label: 'Fast Fashion', to: '/consumerism/fast-fashion' },
  { label: 'Psychology of Consumption', to: '/consumerism/psychology' },
  { label: 'Economic System', to: '/consumerism/economics' },
];

const wasteLinks = [
  { label: 'Plastic Waste', to: '/waste/plastic' },
  { label: 'Food Waste', to: '/waste/food' },
  { label: 'E-Waste', to: '/waste/ewaste' },
  { label: 'Carbon & Climate', to: '/waste/carbon' },
];

function DropdownMenu({ label, links, isActive }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors
          ${isActive ? 'text-forest font-semibold' : 'text-bark/75 hover:text-forest'}`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-1 w-56 bg-cream/95 backdrop-blur-sm border border-forest/10 rounded-xl shadow-hover py-2 z-50"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-bark/80 hover:text-forest hover:bg-forest/5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setMobileSection(null); }, [location]);

  const isConsumerism = location.pathname.startsWith('/consumerism');
  const isWaste = location.pathname.startsWith('/waste');

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled ? 'bg-cream/90 backdrop-blur-md shadow-soft' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-forest rounded-lg flex items-center justify-center group-hover:bg-forest-light transition-colors">
              <Leaf size={16} className="text-cream" />
            </div>
            <span className="font-display font-bold text-forest text-lg">GreenSwap</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <DropdownMenu label="Consumerism" links={consumerismLinks} isActive={isConsumerism} />
            <DropdownMenu label="Waste" links={wasteLinks} isActive={isWaste} />
            <Link to="/stats"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${location.pathname === '/stats' ? 'text-forest font-semibold' : 'text-bark/75 hover:text-forest'}`}>
              Stats
            </Link>
            <Link to="/solutions"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${location.pathname === '/solutions' ? 'text-forest font-semibold' : 'text-bark/75 hover:text-forest'}`}>
              Solutions
            </Link>
            <Link to="/team"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${location.pathname === '/team' ? 'text-forest font-semibold' : 'text-bark/75 hover:text-forest'}`}>
              Team
            </Link>
            <Link to="/conclusion"
              className="ml-2 btn-primary !py-2 !text-xs">
              Conclusion
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-bark/70 hover:text-forest hover:bg-forest/5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-cream/95 backdrop-blur-md border-t border-forest/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {/* Consumerism section */}
              <button
                onClick={() => setMobileSection(mobileSection === 'c' ? null : 'c')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-bark/75"
              >
                Consumerism <ChevronDown size={14} className={`transition-transform ${mobileSection === 'c' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSection === 'c' && consumerismLinks.map(l => (
                <Link key={l.to} to={l.to} className="block pl-6 pr-3 py-2 text-sm text-bark/70 hover:text-forest">{l.label}</Link>
              ))}

              {/* Waste section */}
              <button
                onClick={() => setMobileSection(mobileSection === 'w' ? null : 'w')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-bark/75"
              >
                Waste <ChevronDown size={14} className={`transition-transform ${mobileSection === 'w' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSection === 'w' && wasteLinks.map(l => (
                <Link key={l.to} to={l.to} className="block pl-6 pr-3 py-2 text-sm text-bark/70 hover:text-forest">{l.label}</Link>
              ))}

              {[{ label: 'Stats', to: '/stats' }, { label: 'Solutions', to: '/solutions' }, { label: 'Team', to: '/team' }, { label: 'Conclusion', to: '/conclusion' }].map(l => (
                <Link key={l.to} to={l.to} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-bark/75 hover:text-forest hover:bg-forest/5">{l.label}</Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
